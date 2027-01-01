/**
 * Vigieau Card - A custom Home Assistant Lovelace card for displaying French drought water restriction data
 * Based on the kamaradclimber/vigieau custom integration
 * https://github.com/kamaradclimber/vigieau
 */

import { LitElement, html, css, PropertyValues, TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { HomeAssistant, LovelaceCardEditor } from 'custom-card-helpers';
import { localizeCommon } from './localize';
import {
  VigieauCardConfig,
  DEFAULT_CONFIG,
  applyCityCodeToConfig,
  getAlertLevelNumber,
  getSeverityRank,
} from './config';
import { VERSION } from './version.generated';

// Bannière de version affichée à l'ouverture du navigateur
console.info(`Vigieau Card v${VERSION}`);

// Re-exported for tests and the editor
export { buildEntityIdsFromCityCode } from './config';

/**
 * Entity state interfaces
 */
interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
  last_changed: string;
  last_updated: string;
  context: {
    id: string;
    parent_id: string | null;
    user_id: string | null;
  };
}

/**
 * Restriction level color mapping (text states from the vigieau integration)
 */
const RESTRICTION_COLORS: Record<string, string> = {
  'aucune restriction': 'green',
  'vigilance': 'green',
  'alerte': 'yellow',
  'alerte renforcée': 'orange',
  'crise': 'red',
  'interdiction sauf exception': 'orange',
  'interdiction': 'red',
  'interdiction sur plage horaire': 'orange',
  'sensibilisation': 'yellow',
  'réduction': 'orange',
};

/**
 * Get the color for a restriction level
 * @param level - The restriction level string
 * @returns The color name or 'grey' if not found or unavailable
 */
export function getRestrictionColor(level: string | null): string {
  if (!level) return 'grey';
  const lowerLevel = level.toLowerCase().trim();
  // États Home Assistant indisponibles / inconnus
  if (lowerLevel === 'unavailable' || lowerLevel === 'unknown') return 'grey';
  return RESTRICTION_COLORS[lowerLevel] || 'grey';
}

/**
 * Get display name for a restriction category using localized strings
 * @param category - The category key
 * @param lang - The language code
 * @returns The display name string
 */
export function getCategoryDisplayName(category: string, lang: string): string {
  const translated = localizeCommon(`categorie.${category}`, lang);
  if (translated !== `categorie.${category}`) {
    return translated;
  }
  // Fallback : remplacer les underscores par des espaces
  return category.replace(/_/g, ' ');
}

/**
 * Get the icon for a restriction category
 * @param category - The category key
 * @returns An mdi icon name
 */
export function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    // French category names from the vigieau integration (legacy)
    alimentation_des_fontaines: 'mdi:fountain',
    jardins_potagers: 'mdi:flower',
    pelouses: 'mdi:grass',
    lavage_des_vehicules: 'mdi:car-wash',
    piscines: 'mdi:pool',
    voiries_trottoirs: 'mdi:road',
    toitures_facades: 'mdi:roof',
    plans_deau: 'mdi:water',
    // New English category keys from the vigieau integration
    fountain_supply: 'mdi:fountain',
    lawn_watering: 'mdi:grass',
    pool_draining_and_filling: 'mdi:pool',
    vegetable_garden_watering: 'mdi:watering-can',
    vehicle_washing: 'mdi:car-wash',
    animal_use: 'mdi:cow',
    canal_water_withdrawal: 'mdi:water-pump',
    golf_course_watering: 'mdi:golf',
    market_gardening_and_crops: 'mdi:corn',
    pond_filling_draining: 'mdi:waves',
    river_navigation: 'mdi:ferry',
    river_works: 'mdi:hydro-power',
    road_and_pavement_watering: 'mdi:road',
    roof_and_facade_washing: 'mdi:home-roof',
    specific_restriction: 'mdi:alert',
    tree_and_plant_watering: 'mdi:tree',
    watercraft_washing: 'mdi:sail-boat',
    // English aliases (fallback)
    fountains: 'mdi:fountain',
    gardens: 'mdi:flower',
    lawns: 'mdi:grass',
    vehicle_wash: 'mdi:car-wash',
    pools: 'mdi:pool',
    roads: 'mdi:road',
    roofs: 'mdi:roof',
    ponds: 'mdi:water',
  };
  return icons[category] || 'mdi:water';
}

/**
 * Custom Lovelace card for Vigieau water restrictions
 */
@customElement('vigieau-card')
export class VigieauCard extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @property() private _config!: VigieauCardConfig;
  @state() private _restrictionsExpanded = true;
  @state() private _entities: {
    alert_level: string | null;
    alert_level_numeric: string | null;
    restrictions: Map<string, { state: string; entity_id: string; attributes: Record<string, unknown>; category: string; entityFound: boolean; isBinary: boolean }>;
  } = {
    alert_level: null,
    alert_level_numeric: null,
    restrictions: new Map(),
  };

  /**
   * Get a default stub configuration for the card
   * Used when adding the card to Lovelace for the first time
   * @returns Default configuration object
   */
  public static getStubConfig(): VigieauCardConfig {
    return {
      type: 'custom:vigieau-card',
      city_code: '',
      alert_level_entity: '',
      alert_level_numeric_entity: '',
      restriction_entities: [],
      show_alert_level: true,
      show_restrictions: true,
      compact: false,
      hide_no_restriction: false,
      show_city: true,
      sort: 'severity',
      show_progress: false,
    };
  }

  /**
   * Get the configuration editor element
   * Dynamically imports and creates the editor component
   * @returns Promise resolving to the editor element
   */
  public static async getConfigElement(): Promise<LovelaceCardEditor> {
    await import('./vigieau-card-editor');
    return document.createElement('vigieau-card-editor') as LovelaceCardEditor;
  }

  /**
   * Set the card configuration
   * Validates and applies the configuration with defaults
   * @param config - The card configuration object
   */
  public setConfig(config: VigieauCardConfig): void {
    // Apply city code to auto-build entity ids for unset fields
    const resolvedConfig = applyCityCodeToConfig(config, config.city_code ?? '');

    this._config = {
      ...DEFAULT_CONFIG,
      ...resolvedConfig,
    };

    this._updateEntities();
  }

  /**
   * Get the card size for layout purposes
   * @returns Card height in grid rows
   */
  public getCardSize(): number {
    return 6;
  }

  /**
   * Get the grid options for Lovelace card layout.
   * The card adapts to a 12-column grid by default, letting Home Assistant
   * size it appropriately within a view.
   * @returns Grid layout options
   */
  public getGridOptions(): { columns: number; min_columns: number } {
    return { columns: 12, min_columns: 6 };
  }

  /**
   * Determine if the card should update based on changed properties
   * Optimizes rendering by only updating when relevant entities change.
   * Entity references are refreshed here (synchronously, before render) to
   * avoid a double render cycle caused by calling requestUpdate() in updated().
   * @param changedProps - Map of changed properties
   * @returns True if the card should re-render
   */
  protected shouldUpdate(changedProps: PropertyValues): boolean {
    if (changedProps.has('_config')) {
      this._updateEntities();
      return true;
    }

    if (changedProps.has('hass')) {
      const oldHass = changedProps.get('hass') as HomeAssistant | undefined;
      if (!oldHass || !this._entities || !this._config) {
        this._updateEntities();
        return true;
      }

      // Check if the alert level entity changed
      if (this._config.alert_level_entity) {
        const oldAlert = oldHass.states[this._config.alert_level_entity];
        const newAlert = this.hass.states[this._config.alert_level_entity];
        if (oldAlert?.state !== newAlert?.state) {
          this._updateEntities();
          return true;
        }
      }

      // Check if the numeric alert level entity changed
      if (this._config.alert_level_numeric_entity) {
        const oldNum = oldHass.states[this._config.alert_level_numeric_entity];
        const newNum = this.hass.states[this._config.alert_level_numeric_entity];
        if (oldNum?.state !== newNum?.state) {
          this._updateEntities();
          return true;
        }
      }

      // Check if restriction entities changed
      const restrictionEntities = this._getRestrictionEntities();
      const changed = restrictionEntities.some((entityId: string) => {
        return oldHass.states[entityId]?.state !== this.hass.states[entityId]?.state;
      });
      if (changed) {
        this._updateEntities();
      }
      return changed;
    }

    return true;
  }

  /**
   * Lifecycle method called after the element updates
   * (entity references are already refreshed in shouldUpdate to avoid double render)
   */
  protected updated(changedProps: PropertyValues): void {
    super.updated(changedProps);
  }

  /**
   * Get all restriction entity ids from the configuration
   * @returns Array of entity IDs
   */
  private _getRestrictionEntities(): string[] {
    return this._config.restriction_entities || [];
  }

  /**
   * Get the state object for an entity
   * @param entityId - The entity ID to retrieve
   * @returns The entity state object or undefined if not found
   */
  private _getState(entityId: string | null): HassEntity | undefined {
    if (!entityId || !this.hass) return undefined;
    return this.hass.states[entityId] as HassEntity | undefined;
  }



/**
 * Get the color from the entity attributes (Couleur attribute from vigieau)
 * @param attributes - The entity attributes
 * @returns The color or null if not found
 */
  private _getColorFromAttributes(attributes: Record<string, unknown> | undefined | null): string | null {
    if (!attributes) return null;
    const couleur = attributes['Couleur'] ?? attributes['couleur'];
    if (couleur && typeof couleur === 'string') return couleur;
    return null;
  }

  /**
   * Extract the category name from an entity id for display purposes.
   * Supports both the legacy vigieau naming and the new outdoor_vigieau / vigieau_aep naming.
   * sensor.{categorie}_restrictions_{ville}  -> categorie
   * sensor.vigieau_aep_{categorie}_restrictions_in_{ville} -> categorie
   * binary_sensor.vigieau-{categorie}-...   -> categorie (after vigieau-)
   * binary_sensor.outdoor_vigieau_{ville}_aep_{categorie}_allowed_in_{ville} -> categorie
   * @param entityId - The entity ID
   * @returns The category key or empty string if it cannot be extracted
   */
  private _extractCategoryFromEntityId(entityId: string): string {
    // New vigieau naming: sensor.vigieau_aep_{category}_restrictions_in_{city}
    const sensorNewMatch = entityId.match(/^sensor\.vigieau_aep_(.+)_restrictions_in_/);
    if (sensorNewMatch) {
      return sensorNewMatch[1];
    }
    // New vigieau naming: binary_sensor.outdoor_vigieau_{city}_aep_{category}_allowed_in_{city}
    const binaryNewMatch = entityId.match(/^binary_sensor\.outdoor_vigieau_.+_aep_(.+)_allowed_in_/);
    if (binaryNewMatch) {
      return binaryNewMatch[1];
    }
    // Legacy vigieau naming: sensor.{category}_restrictions_{city}
    const sensorMatch = entityId.match(/^sensor\.(.+)_restrictions_/);
    if (sensorMatch) {
      return sensorMatch[1];
    }
    // Legacy vigieau naming: binary_sensor.vigieau-{category}-...
    const binaryMatch = entityId.match(/^binary_sensor\.vigieau-(.+)-/);
    if (binaryMatch) {
      return binaryMatch[1];
    }
    // Fallback: use the part after the domain and before the last _restrictions or suffix
    const parts = entityId.split('.');
    if (parts.length > 1) {
      return parts[1].replace(/_restrictions.*$/, '');
    }
    return '';
  }

  /**
   * Update entity references based on the config and HA state
   * All configured restriction entities are added to the map, even when they
   * do not exist yet in hass.states, so they are displayed (as unknown) instead
   * of being silently dropped.
   */
  private _updateEntities(): void {
    if (!this.hass || !this._config) return;

    // Update alert level entities
    const alertEntity = this._getState(this._config.alert_level_entity ?? null);
    this._entities.alert_level = alertEntity?.state || null;
    this._entities.alert_level_numeric = this._getState(this._config.alert_level_numeric_entity ?? null)?.state || null;

    // Update restriction entities
    // Index by entity_id (unique) instead of category to avoid collisions between cities
    this._entities.restrictions.clear();
    const restrictionEntities = this._getRestrictionEntities();
    for (const entityId of restrictionEntities) {
      const state = this._getState(entityId);
      let category = '';
      if (state) {
        // Prefer the entity attribute (if the vigieau integration exposes it)
        const catAttr = state.attributes;
        if (catAttr && catAttr.categorie !== undefined) {
          category = catAttr.categorie as string;
        } else if (catAttr && catAttr.category !== undefined) {
          category = catAttr.category as string;
        }
      }
      // Fallback: extract from the entity id (works even when the entity has no state yet)
      if (!category) {
        category = this._extractCategoryFromEntityId(entityId);
      }
      this._entities.restrictions.set(entityId, {
        state: state?.state ?? '',
        entity_id: state?.entity_id ?? entityId,
        attributes: state?.attributes ?? {},
        category,
        entityFound: Boolean(state),
        isBinary: this._isBinarySensor(entityId),
      });
    }
  }

  /**
   * Get translated restriction level name
   * @param level - The raw level string
   * @returns A nicer display name
   */
  private _getDisplayLevel(level: string | null): string {
    if (!level) return 'Inconnu';
    // Capitalize first letter
    return level.charAt(0).toUpperCase() + level.slice(1);
  }

  /**
   * Check if an entity is a binary sensor
   * @param entityId - The entity ID
   * @returns True if the entity is a binary_sensor
   */
  private _isBinarySensor(entityId: string): boolean {
    return entityId.startsWith('binary_sensor.');
  }

  /**
   * Render the card header with alert level
   * @returns Template result for the header section
   */
  private _renderHeader(): TemplateResult {
    const alertLevel = this._entities.alert_level;
    const lang = this.hass?.locale?.language || this.hass?.language || 'fr';

    // Get color for the alert level: prefer the entity attribute 'Couleur', then fall back to text mapping
    let color = getRestrictionColor(alertLevel);
    const alertEntityState = this._getState(this._config.alert_level_entity ?? null);
    const attrColor = alertEntityState
      ? this._getColorFromAttributes(alertEntityState.attributes)
      : null;
    if (attrColor) {
      color = attrColor;
    }

    // Détecter si l'entité est configurée mais introuvable dans Home Assistant
    const entityNotFound = Boolean(this._config.alert_level_entity) && !alertEntityState;

    let alertText: string;
    if (entityNotFound) {
      alertText = localizeCommon('entity_not_found', lang);
    } else if (!alertLevel) {
      alertText = localizeCommon('unknown', lang);
    } else if (alertLevel === 'unavailable') {
      alertText = localizeCommon('entity_unavailable', lang);
    } else if (alertLevel === 'unknown') {
      alertText = localizeCommon('entity_unknown', lang);
    } else {
      alertText = this._getDisplayLevel(alertLevel);
    }

    // Numeric alert level (0-4): from the numeric entity when available,
    // otherwise derived from the textual level so the number is always shown.
    let alertNumber: number | null = null;
    if (!entityNotFound && alertLevel && alertLevel !== 'unavailable' && alertLevel !== 'unknown') {
      const parsedNumeric = this._entities.alert_level_numeric !== null
        ? parseFloat(this._entities.alert_level_numeric)
        : NaN;
      if (!Number.isNaN(parsedNumeric) && parsedNumeric >= 0 && parsedNumeric <= 4) {
        alertNumber = parsedNumeric;
      } else {
        alertNumber = getAlertLevelNumber(alertLevel);
      }
    }
    const alertNumberText = alertNumber !== null
      ? localizeCommon('alert_level_number', lang).replace('{number}', String(alertNumber))
      : '';
    const alertHint = localizeCommon('alert_level_hint', lang);

    // City badge (optional)
    let cityHtml: TemplateResult = html``;
    if (this._config.show_city && this._config.city_code) {
      cityHtml = html`<span class="card-city">${this._config.city_code}</span>`;
    }

    // Active restrictions counter
    let activeCountHtml: TemplateResult = html``;
    if (this._config.show_restrictions) {
      const activeCount = this._getRestrictionEntities().filter((eid) => {
        const info = this._entities.restrictions.get(eid);
        return info && !this._isNoRestriction(info.state);
      }).length;
      if (activeCount > 0) {
        const activeLabel = localizeCommon('active_restrictions', lang);
        const activeHint = localizeCommon('active_restrictions_hint', lang);
        activeCountHtml = html`<span class="active-count" title="${activeHint}" aria-label="${activeCount} ${activeLabel} — ${activeHint}">${activeCount} ${activeLabel}</span>`;
      }
    }

    const alertEntityId = this._config.alert_level_entity;
    const showAlert = Boolean(this._config.show_alert_level && this._config.alert_level_entity);
    const hasRestrictions = (this._config.restriction_entities ?? []).length > 0;
    const showRestrictionsToggle = Boolean(this._config.show_restrictions && hasRestrictions);
    const toggleLabel = localizeCommon('toggle_restrictions', lang);

    let toggleHtml: TemplateResult = html``;
    if (showRestrictionsToggle) {
      toggleHtml = html`
        <button
          class="restrictions-toggle"
          type="button"
          aria-expanded="${this._restrictionsExpanded}"
          aria-controls="restrictions-panel"
          aria-label="${toggleLabel}"
          title="${toggleLabel}"
          @click=${this._toggleRestrictions}
        >
          <ha-icon icon="${this._restrictionsExpanded ? 'mdi:chevron-up' : 'mdi:chevron-down'}"></ha-icon>
        </button>
      `;
    }

    return html`
      <div class="card-header">
        <div class="header-main">
          <div class="card-title">
            <h3 id="vigieau-title">Vigieau</h3>
            ${cityHtml}
            ${toggleHtml}
          </div>
          <div class="header-meta">
            ${activeCountHtml}
          </div>
          ${showAlert
            ? html`
                <div
                  class="alert-level ${color} ${entityNotFound ? 'entity-not-found' : ''}"
                  role="button"
                  tabindex="0"
                  aria-label="${alertText}${alertNumberText ? ` — ${alertNumberText}` : ''}"
                  aria-live="polite"
                  title="${alertHint}"
                  @click=${() => this._showMoreInfo(alertEntityId ?? null)}
                  @keydown=${(e: KeyboardEvent) => this._handleCardKeyDown(e, alertEntityId ?? null)}
                >
                  <ha-icon icon="mdi:alert-circle-outline" style="color: ${color};" aria-hidden="true"></ha-icon>
                  <span class="alert-label">${alertText}</span>
                  ${alertNumberText
                    ? html`<span class="alert-number">${alertNumberText}</span>`
                    : ''}
                </div>
              `
            : ''}
        </div>
      </div>
    `;
  }

  /**
   * Render the alert level progress bar (0-4 scale)
   * @returns Template result for the progress bar section
   */
  private _renderProgressBar(): TemplateResult {
    const alertLevelNumeric = this._entities.alert_level_numeric;
    const lang = this.hass?.locale?.language || this.hass?.language || 'fr';
    const numericValue = alertLevelNumeric ? parseFloat(alertLevelNumeric) : 0;
    const clampedValue = Math.max(0, Math.min(4, numericValue));
    const percent = (clampedValue / 4) * 100;

    return html`
      <div class="progress-section" aria-labelledby="progress-label">
        <span id="progress-label" class="visually-hidden">
          ${localizeCommon('progress_bar', lang)}
        </span>
        <div class="progress-bar" role="progressbar"
             aria-valuemin="0" aria-valuemax="4" aria-valuenow="${clampedValue}"
             aria-label="${localizeCommon('progress_bar', lang)}: ${clampedValue}">
          <div class="progress-fill" style="width: ${percent}%;"></div>
        </div>
        <span class="progress-percent">${clampedValue} / 4</span>
      </div>
    `;
  }

  /**
   * Render the restrictions grid
   * @returns Template result for the restrictions section
   */
  private _renderRestrictions(): TemplateResult {
    const restrictions = this._entities.restrictions;
    const lang = this.hass?.locale?.language || this.hass?.language || 'fr';

    if (restrictions.size === 0) {
      return html`
        <div class="restrictions-grid">
          <span>${localizeCommon('no_data', lang)}</span>
        </div>
      `;
    }

    // Filter out categories with no active restriction if configured
    let restrictedEntries = Array.from(restrictions.entries());
    if (this._config.hide_no_restriction) {
      restrictedEntries = restrictedEntries.filter((entry) => {
        const info = entry[1];
        return !this._isNoRestriction(info.state);
      });
    }

    // Sort restrictions according to config
    if (this._config.sort === 'alpha') {
      restrictedEntries.sort((a, b) => {
        const nameA = getCategoryDisplayName(a[1].category, lang);
        const nameB = getCategoryDisplayName(b[1].category, lang);
        return nameA.localeCompare(nameB, lang);
      });
    } else if (this._config.sort === 'severity') {
      restrictedEntries.sort((a, b) => {
        return getSeverityRank(b[1].state) - getSeverityRank(a[1].state);
      });
    }
    // 'config' keeps the original order

    if (restrictedEntries.length === 0) {
      return html`
        <div class="restrictions-grid">
          <span>${localizeCommon('no_active_restrictions', lang)}</span>
        </div>
      `;
    }

    // Les entités introuvables sont masquées (pas de cellule vide dans la grille)
    const visibleEntries = restrictedEntries.filter(([, info]) => info.entityFound);

    // Build grid HTML from restrictions map
    const gridItems = visibleEntries.map(([, info]) => {
      const { state, entity_id, attributes, category } = info;
      const colorAttr = this._getColorFromAttributes(attributes);
      const color = colorAttr || getRestrictionColor(state);
      const displayName = getCategoryDisplayName(category, lang);
      const isBinary = info.isBinary;

      // Build title with attributes if available
      let title = displayName;
      const currentlyRestricted = attributes['currently_restricted'];
      if (currentlyRestricted !== undefined) {
        title += ` - ${localizeCommon('currently_restricted', lang)}: ${currentlyRestricted ? localizeCommon('yes', lang) : localizeCommon('no', lang)}`;
      }
      const nextStart = attributes['next_restriction_start'];
      const nextEnd = attributes['next_restriction_end'];
      if (nextStart && nextEnd) {
        title += ` - ${localizeCommon('next_restriction', lang)}: ${nextStart} / ${nextEnd}`;
      }
      // Usage details from the vigieau integration (e.g. "usage: Arrosage des pelouses… Interdit.")
      const usageEntries = Object.entries(attributes).filter(([key]) =>
        key.startsWith('usage: ')
      );
      for (const [key, value] of usageEntries) {
        const usageText = key.replace(/^usage:\s*/, '');
        const usageValue = typeof value === 'string' ? value : String(value);
        title += ` - ${usageText}: ${usageValue}`;
      }

      // Icon by category (or binary state)
      const icon = isBinary
        ? (state === 'on' ? 'mdi:water-off' : 'mdi:water-check')
        : getCategoryIcon(category);

      // Restriction level text (lowercase -> capitalize)
      let levelText: string;
      if (!state) {
        levelText = localizeCommon('unknown', lang);
      } else if (state === 'unavailable') {
        levelText = localizeCommon('entity_unavailable', lang);
      } else if (state === 'unknown') {
        levelText = localizeCommon('entity_unknown', lang);
      } else {
        levelText = this._getDisplayLevel(state);
      }

      const ariaLabel = `${displayName}: ${levelText}`;

      return html`
        <div
          class="restriction-item ${this._config.compact ? 'compact' : ''} ${isBinary ? 'binary' : ''}"
          role="button"
          tabindex="0"
          aria-label="${ariaLabel}"
          aria-labelledby="restriction-name-${entity_id}"
          title="${title}"
          @click=${() => this._showMoreInfo(entity_id)}
          @keydown=${(e: KeyboardEvent) => this._handleCardKeyDown(e, entity_id)}
          style="border-color: ${color};"
        >
          <ha-icon icon="${icon}" style="color: ${color};" aria-hidden="true"></ha-icon>
          <div class="restriction-content">
            <span id="restriction-name-${entity_id}" class="restriction-name">${displayName}</span>
            <span class="restriction-level" style="color: ${color};">${levelText}</span>
          </div>
        </div>
      `;
    });

    return html`
      <div class="restrictions-grid ${this._config.compact ? 'compact' : ''}">
        ${gridItems}
      </div>
    `;
  }

  /**
   * Render a configuration-missing message when no entities are set up
   * @returns Template result for the configuration message
   */
  private _renderConfigMissing(): TemplateResult {
    const lang = this.hass?.locale?.language || this.hass?.language || 'fr';
    return html`
      <div class="config-missing">
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
        <span>${localizeCommon('configure_entities', lang)}</span>
      </div>
    `;
  }

  /**
   * Show more-info dialog for an entity
   * @param entityId - The entity ID to show details for
   */
  private _showMoreInfo(entityId: string | null): void {
    if (!entityId) return;

    const event = new CustomEvent('hass-more-info', {
      detail: { entityId },
      bubbles: true,
      composed: true,
    });
    this.dispatchEvent(event);
  }

  /**
   * Check if a restriction state means "no restriction"
   * @param state - The restriction state string
   * @returns True if the state indicates no active restriction
   */
  private _isNoRestriction(state: string | null): boolean {
    if (!state) return false;
    const lower = state.toLowerCase().trim();
    return (
      lower === 'aucune restriction' ||
      lower === 'vigilance' ||
      lower === 'aucune' ||
      lower === 'normale' ||
      lower === 'aucun' ||
      lower === 'rien'
    );
  }

  /**
   * Handle keyboard events on clickable card elements (Enter / Space).
   * @param event - The keyboard event
   * @param entityId - The entity ID to show more info for
   */
  private _handleCardKeyDown(event: KeyboardEvent, entityId: string | null): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this._showMoreInfo(entityId);
    }
  }

  /**
   * Toggle the visibility of the restrictions panel from the header.
   */
  private _toggleRestrictions(): void {
    this._restrictionsExpanded = !this._restrictionsExpanded;
  }

  /**
   * Render the complete card
   * Combines all sections based on configuration
   * @returns Template result for the entire card
   */
  protected render(): TemplateResult {
    if (!this._config || !this.hass) {
      return html``;
    }

    // If no entities are configured, show a configuration message
    const hasAlert = Boolean(this._config.alert_level_entity);
    const hasRestrictions = (this._config.restriction_entities ?? []).length > 0;
    if (!hasAlert && !hasRestrictions) {
      return html`
        <ha-card>
          ${this._renderConfigMissing()}
        </ha-card>
      `;
    }

    const showHeader = (this._config.show_alert_level && hasAlert) || (this._config.show_restrictions && hasRestrictions);

    return html`
      <ha-card class="${this._config.compact ? 'compact' : ''}">
        ${showHeader ? this._renderHeader() : ''}
        ${this._config.show_progress && hasAlert ? this._renderProgressBar() : ''}
        ${this._config.show_restrictions && hasRestrictions
          ? html`<div id="restrictions-panel" ?hidden=${!this._restrictionsExpanded}>${this._renderRestrictions()}</div>`
          : ''}
      </ha-card>
    `;
  }

  static get styles() {
    return css`
      :host {
        display: block;
      }

      ha-card {
        padding: 16px;
        --ha-card-box-shadow: none;
      }

      .card-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 16px;
        padding-bottom: 12px;
        border-bottom: 1px solid var(--divider-color);
        gap: 16px;
      }

      .header-main {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 6px;
      }

      .card-title {
        font-weight: 700;
        font-size: 1.25em;
        color: var(--primary-text-color);
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 0;
      }

      .card-title h3 {
        margin: 0;
        font-size: inherit;
        font-weight: inherit;
      }

      .restrictions-toggle {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        padding: 0;
        border: none;
        border-radius: 50%;
        background: transparent;
        color: var(--secondary-text-color);
        cursor: pointer;
        transition: background 0.2s ease, color 0.2s ease;
      }

      .restrictions-toggle:hover {
        background: var(--secondary-background-color);
        color: var(--primary-text-color);
      }

      .restrictions-toggle:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }

      .restrictions-toggle ha-icon {
        width: 24px;
        height: 24px;
      }

      #restrictions-panel[hidden] {
        display: none;
      }

      .card-city {
        font-size: 0.8em;
        color: var(--secondary-text-color);
        background: var(--secondary-background-color);
        padding: 2px 8px;
        border-radius: 4px;
        border: 1px solid var(--divider-color);
        white-space: nowrap;
      }

      .header-meta {
        display: flex;
        gap: 12px;
        font-size: 0.8em;
        color: var(--secondary-text-color);
        flex-wrap: wrap;
      }

      .active-count {
        white-space: nowrap;
      }

      .alert-level {
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        transition: all 0.2s ease;
        padding: 6px 10px;
        border-radius: 8px;
        background: var(--secondary-background-color);
        border: 1px solid var(--divider-color);
      }

      .alert-level:hover {
        color: var(--primary-color);
        background: var(--divider-color);
      }

      .alert-level ha-icon {
        width: 24px;
        height: 24px;
        color: var(--secondary-text-color);
      }

      .alert-level span {
        font-weight: bold;
        font-size: 1.2em;
      }

      .alert-level .alert-number {
        font-weight: 500;
        font-size: 0.8em;
        color: var(--secondary-text-color);
        white-space: nowrap;
      }

      .alert-level.entity-not-found {
        color: var(--warning-color, var(--primary-color));
      }

      .alert-level.entity-not-found ha-icon {
        color: var(--warning-color, var(--primary-color));
      }

      .progress-bar {
        width: 100%;
        height: 8px;
        background: var(--secondary-background-color);
        border-radius: 4px;
        overflow: hidden;
        margin-top: 8px;
      }

      .progress-fill {
        height: 100%;
        border-radius: 4px;
        transition: width 0.3s ease;
      }

      .progress-percent {
        margin-top: 4px;
        text-align: right;
        font-size: 0.85em;
        color: var(--secondary-text-color);
      }

      .restrictions-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
        gap: 12px;
        margin-top: 16px;
      }

      .restriction-item {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        padding: 10px;
        background: var(--card-background-color);
        border-radius: 8px;
        border: 2px solid var(--divider-color);
        cursor: pointer;
        transition: all 0.2s ease;
        min-height: 80px;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
      }

      .restriction-item:hover {
        border-color: var(--primary-color);
        background: var(--secondary-background-color);
      }

      .restriction-item:active {
        transform: scale(0.98);
        border-color: var(--primary-color);
        background: var(--secondary-background-color);
      }

      .restriction-item.entity-not-found {
        border-color: var(--disabled-text-color, #aaa);
        opacity: 0.6;
      }

      .restriction-item.entity-not-found ha-icon {
        color: var(--disabled-text-color, #aaa);
      }

      .restriction-item.entity-not-found .restriction-level {
        color: var(--disabled-text-color, #aaa);
      }

      .restriction-item ha-icon {
        width: 20px;
        height: 20px;
        flex-shrink: 0;
        margin-top: 2px;
      }

      .restriction-content {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
      }

      .restriction-name {
        font-size: 0.85em;
        color: var(--primary-text-color);
        font-weight: 500;
        overflow: hidden;
        max-width: 150px;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        line-height: 1.3;
      }

      .restriction-level {
        font-size: 0.75em;
        color: var(--secondary-text-color);
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }

      /* Accessibility: focus visible for keyboard navigation */
      .alert-level[role="button"]:focus-visible,
      .restriction-item[role="button"]:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }

      .alert-level[role="button"],
      .restriction-item[role="button"] {
        outline: none;
      }

      /* Compact mode */
      ha-card.compact {
        padding: 8px;
      }

      ha-card.compact .card-header {
        margin-bottom: 8px;
        padding-bottom: 6px;
      }

      ha-card.compact .alert-level span {
        font-size: 1em;
      }

      ha-card.compact .alert-level .alert-number {
        font-size: 0.8em;
      }

      ha-card.compact .card-title {
        font-size: 1.1em;
      }

      .restrictions-grid.compact {
        gap: 6px;
        margin-top: 8px;
      }

      .restriction-item.compact {
        padding: 6px;
        min-height: 60px;
        gap: 6px;
      }

      .restriction-item.compact ha-icon {
        width: 16px;
        height: 16px;
      }

      .restriction-item.compact .restriction-name {
        font-size: 0.75em;
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        line-height: 1.2;
      }

      .restriction-item.compact .restriction-level {
        font-size: 0.65em;
      }

      .visually-hidden {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }

      .config-missing {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 20px;
        color: var(--secondary-text-color);
        text-align: center;
      }

      .config-missing ha-icon {
        width: 24px;
        height: 24px;
        color: var(--primary-color);
      }

      .refresh-button {
        width: 24px;
        height: 24px;
        color: var(--primary-color);
        cursor: pointer;
        margin-left: auto;
        transition: transform 0.2s ease;
      }

      .refresh-button:hover {
        color: var(--primary-text-color);
        transform: rotate(90deg);
      }

      .refresh-button:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }

      /* Accessibility: respect prefers-reduced-motion */
      @media (prefers-reduced-motion: reduce) {
        *,
        *::before,
        *::after {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
          scroll-behavior: auto !important;
        }

        .alert-level,
        .restriction-item {
          transition: none !important;
        }

        .restriction-item:active {
          transform: none !important;
        }

        .refresh-button:hover {
          transform: none !important;
        }
      }

      @media (max-width: 600px) {
        .restrictions-grid {
          grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
        }

        .restriction-item {
          padding: 8px;
        }

        .restriction-item span {
          max-width: 150px;
          font-size: 0.8em;
        }

        .card-header {
          flex-direction: column;
          align-items: flex-start;
          gap: 8px;
        }

        .alert-level {
          width: 100%;
        }
      }
    `;
  }
}

// Register card in Home Assistant
interface CustomCard {
  type: string;
  name: string;
  description: string;
  preview: boolean;
  documentationURL: string;
}

declare global {
  interface Window {
    customCards: CustomCard[];
  }
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: 'vigieau-card',
  name: 'Vigieau Eau',
  description: 'French drought water restrictions card',
  preview: false,
  documentationURL: 'https://github.com/kamaradclimber/vigieau',
});
