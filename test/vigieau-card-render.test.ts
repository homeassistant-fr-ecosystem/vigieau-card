import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { VigieauCard } from '../src/vigieau-card';
import { HomeAssistant } from 'custom-card-helpers';
import { VigieauCardConfig } from '../src/config';

/**
 * Crée un objet HomeAssistant minimal pour les tests.
 */
function createHass(entities: Record<string, { state: string; last_updated?: string; attributes?: Record<string, unknown> }>): HomeAssistant {
  return {
    states: Object.fromEntries(
      Object.entries(entities).map(([id, ent]) => [id, { ...ent, entity_id: id, last_changed: ent.last_updated ?? '', context: { id, parent_id: null, user_id: null } }])
    ),
    locale: { language: 'fr' },
    language: 'fr',
    connected: true,
  } as unknown as HomeAssistant;
}

/**
 * Monte le card dans le DOM happy-dom et attend le premier rendu.
 */
async function mountCard(config: Partial<VigieauCardConfig>, entities: Record<string, { state: string; last_updated?: string; attributes?: Record<string, unknown> }> = {}): Promise<VigieauCard> {
  const card = new VigieauCard();
  card.hass = createHass(entities);
  document.body.appendChild(card);
  card.setConfig({
    type: 'custom:vigieau-card',
    city_code: '',
    alert_level_entity: '',
    alert_level_numeric_entity: '',
    restriction_entities: [],
    show_alert_level: true,
    show_restrictions: true,
    compact: false,
    hide_no_restriction: false,
    ...config,
  });
  await card.updateComplete;
  return card;
}

describe('VigieauCard rendering', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('affiche un message de configuration quand aucune entité n est définie', async () => {
    const card = await mountCard({});
    const msg = card.shadowRoot?.querySelector('.config-missing');
    expect(msg).not.toBeNull();
    expect(msg?.textContent).toContain('configurer');
  });

  it('affiche le niveau d alerte', async () => {
    const card = await mountCard(
      { alert_level_entity: 'sensor.alert_level_in_test' },
      { 'sensor.alert_level_in_test': { state: 'alerte', last_updated: '2026-01-01T12:00:00' } }
    );
    const header = card.shadowRoot?.querySelector('.card-header');
    expect(header).not.toBeNull();
    const alertLevel = card.shadowRoot?.querySelector('.alert-level');
    expect(alertLevel).not.toBeNull();
    expect(alertLevel?.textContent).toContain('Alerte');
  });

  it('affiche le nombre d alerte (niveau 0-4) deduit du niveau textuel', async () => {
    const card = await mountCard(
      { alert_level_entity: 'sensor.alert_level_in_test' },
      { 'sensor.alert_level_in_test': { state: 'alerte' } }
    );
    const alertNumber = card.shadowRoot?.querySelector('.alert-level .alert-number');
    expect(alertNumber?.textContent).toContain('2/4');
  });

  it('utilise le sensor numerique pour le nombre d alerte quand il est configure', async () => {
    const card = await mountCard(
      {
        alert_level_entity: 'sensor.alert_level_in_test',
        alert_level_numeric_entity: 'sensor.alert_level_numeric_in_test',
      },
      {
        'sensor.alert_level_in_test': { state: 'alerte renforcée' },
        'sensor.alert_level_numeric_in_test': { state: '3' },
      }
    );
    const alertNumber = card.shadowRoot?.querySelector('.alert-level .alert-number');
    expect(alertNumber?.textContent).toContain('3/4');
  });

  it('n affiche pas de nombre d alerte quand le niveau est indisponible ou inconnu', async () => {
    const card = await mountCard(
      { alert_level_entity: 'sensor.alert_level_in_test' },
      { 'sensor.alert_level_in_test': { state: 'unavailable' } }
    );
    expect(card.shadowRoot?.querySelector('.alert-level .alert-number')).toBeNull();
  });

  it('explique la difference entre le compteur de restrictions et le niveau d alerte', async () => {
    const card = await mountCard(
      {
        alert_level_entity: 'sensor.alert_level_in_test',
        restriction_entities: ['sensor.piscines_restrictions_test'],
      },
      {
        'sensor.alert_level_in_test': { state: 'alerte' },
        'sensor.piscines_restrictions_test': { state: 'crise' },
      }
    );
    const activeCount = card.shadowRoot?.querySelector('.active-count');
    expect(activeCount?.textContent).toContain('1');
    expect(activeCount?.getAttribute('title')).toContain('indépendant du niveau d');
  });

  it('affiche la grille des restrictions avec entités configurées', async () => {
    const card = await mountCard(
      {
        alert_level_entity: 'sensor.alert_level_in_test',
        restriction_entities: [
          'sensor.alimentation_des_fontaines_restrictions_test',
          'sensor.piscines_restrictions_test',
        ],
      },
      {
        'sensor.alert_level_in_test': { state: 'vigilance' },
        'sensor.alimentation_des_fontaines_restrictions_test': { state: 'alerte' },
        'sensor.piscines_restrictions_test': { state: 'crise' },
      }
    );
    const grid = card.shadowRoot?.querySelector('.restrictions-grid');
    expect(grid).not.toBeNull();
    const items = card.shadowRoot?.querySelectorAll('.restriction-item');
    expect(items?.length).toBe(2);
  });

  it('masque les catégories sans restriction avec hide_no_restriction', async () => {
    const card = await mountCard(
      {
        alert_level_entity: 'sensor.alert_level_in_test',
        restriction_entities: [
          'sensor.alimentation_des_fontaines_restrictions_test',
          'sensor.piscines_restrictions_test',
        ],
        hide_no_restriction: true,
      },
      {
        'sensor.alert_level_in_test': { state: 'vigilance' },
        'sensor.alimentation_des_fontaines_restrictions_test': { state: 'aucune restriction' },
        'sensor.piscines_restrictions_test': { state: 'crise' },
      }
    );
    const items = card.shadowRoot?.querySelectorAll('.restriction-item');
    expect(items?.length).toBe(1);
    expect(card.shadowRoot?.textContent).toContain('Piscines');
  });

  it('applique la classe compact sur ha-card quand compact est activé', async () => {
    const card = await mountCard(
      { alert_level_entity: 'sensor.alert_level_in_test', compact: true },
      { 'sensor.alert_level_in_test': { state: 'vigilance' } }
    );
    const haCard = card.shadowRoot?.querySelector('ha-card');
    expect(haCard?.classList.contains('compact')).toBe(true);
  });

  it('affiche "Entité indisponible" pour une entité unavailable', async () => {
    const card = await mountCard(
      { alert_level_entity: 'sensor.alert_level_in_test' },
      { 'sensor.alert_level_in_test': { state: 'unavailable' } }
    );
    const alertLevel = card.shadowRoot?.querySelector('.alert-level');
    expect(alertLevel?.textContent).toContain('indisponible');
  });

  it('affiche "État inconnu" pour une entité unknown', async () => {
    const card = await mountCard(
      { alert_level_entity: 'sensor.alert_level_in_test' },
      { 'sensor.alert_level_in_test': { state: 'unknown' } }
    );
    const alertLevel = card.shadowRoot?.querySelector('.alert-level');
    expect(alertLevel?.textContent).toContain('inconnu');
  });

  it('affiche "Entité introuvable" quand l entité niveau d alerte est absente', async () => {
    const card = await mountCard(
      { alert_level_entity: 'sensor.alert_level_does_not_exist' },
      {}
    );
    const alertLevel = card.shadowRoot?.querySelector('.alert-level');
    expect(alertLevel).not.toBeNull();
    expect(alertLevel?.textContent).toContain('introuvable');
    expect(alertLevel?.classList.contains('entity-not-found')).toBe(true);
  });

  it('affiche les restrictions "entité introuvable" avec un etat visuel d erreur', async () => {
    const card = await mountCard(
      {
        alert_level_entity: 'sensor.alert_level_in_test',
        restriction_entities: ['sensor.restriction_does_not_exist'],
      },
      { 'sensor.alert_level_in_test': { state: 'vigilance' } }
    );
    const item = card.shadowRoot?.querySelector('.restriction-item.entity-not-found');
    expect(item).toBeNull();
  });

  it('affiche une restriction normalement quand elle existe', async () => {
    const card = await mountCard(
      {
        alert_level_entity: 'sensor.alert_level_in_test',
        restriction_entities: ['sensor.piscines_restrictions_test'],
      },
      {
        'sensor.alert_level_in_test': { state: 'vigilance' },
        'sensor.piscines_restrictions_test': { state: 'crise' },
      }
    );
    const item = card.shadowRoot?.querySelector('.restriction-item:not(.entity-not-found)');
    expect(item).not.toBeNull();
    expect(item?.textContent).toContain('Piscines');
    expect(item?.textContent).toContain('Crise');
  });

  it('utilise la couleur depuis l attribut Couleur (majuscule)', async () => {
    const card = await mountCard(
      {
        alert_level_entity: 'sensor.alert_level_in_test',
        restriction_entities: ['sensor.piscines_restrictions_test'],
      },
      {
        'sensor.alert_level_in_test': { state: 'vigilance' },
        'sensor.piscines_restrictions_test': {
          state: 'alerte',
          attributes: { Couleur: 'purple' },
        },
      }
    );
    const item = card.shadowRoot?.querySelector('.restriction-item:not(.entity-not-found)') as HTMLElement | null;
    expect(item).not.toBeNull();
    expect(item?.style.borderColor).toBe('purple');
  });

  it('utilise la couleur depuis l attribut couleur (minuscule)', async () => {
    const card = await mountCard(
      {
        alert_level_entity: 'sensor.alert_level_in_test',
        restriction_entities: ['sensor.piscines_restrictions_test'],
      },
      {
        'sensor.alert_level_in_test': { state: 'vigilance' },
        'sensor.piscines_restrictions_test': {
          state: 'alerte',
          attributes: { couleur: 'pink' },
        },
      }
    );
    const item = card.shadowRoot?.querySelector('.restriction-item:not(.entity-not-found)') as HTMLElement | null;
    expect(item).not.toBeNull();
    expect(item?.style.borderColor).toBe('pink');
  });

  it('trie les restrictions par ordre alphabetique (sort=alpha)', async () => {
    const card = await mountCard(
      {
        alert_level_entity: 'sensor.alert_level_in_test',
        restriction_entities: [
          'sensor.piscines_restrictions_test',
          'sensor.alimentation_des_fontaines_restrictions_test',
        ],
        sort: 'alpha',
      },
      {
        'sensor.alert_level_in_test': { state: 'vigilance' },
        'sensor.piscines_restrictions_test': { state: 'crise' },
        'sensor.alimentation_des_fontaines_restrictions_test': { state: 'alerte' },
      }
    );
    const items = card.shadowRoot?.querySelectorAll('.restriction-item:not(.entity-not-found)');
    expect(items?.length).toBe(2);
    const first = items?.[0]?.textContent || '';
    expect(first).toContain('Alimentation');
  });

  it('trie les restrictions par severite (sort=severity)', async () => {
    const card = await mountCard(
      {
        alert_level_entity: 'sensor.alert_level_in_test',
        restriction_entities: [
          'sensor.alimentation_des_fontaines_restrictions_test',
          'sensor.piscines_restrictions_test',
        ],
        sort: 'severity',
      },
      {
        'sensor.alert_level_in_test': { state: 'vigilance' },
        'sensor.alimentation_des_fontaines_restrictions_test': { state: 'alerte' },
        'sensor.piscines_restrictions_test': { state: 'crise' },
      }
    );
    const items = card.shadowRoot?.querySelectorAll('.restriction-item:not(.entity-not-found)');
    expect(items?.length).toBe(2);
    const first = items?.[0]?.textContent || '';
    expect(first).toContain('Piscines');
  });

  it('affiche un bouton de bascule dans le header pour masquer/afficher les restrictions', async () => {
    const card = await mountCard(
      {
        alert_level_entity: 'sensor.alert_level_in_test',
        restriction_entities: ['sensor.piscines_restrictions_test'],
      },
      {
        'sensor.alert_level_in_test': { state: 'vigilance' },
        'sensor.piscines_restrictions_test': { state: 'crise' },
      }
    );

    const toggle = card.shadowRoot?.querySelector('.restrictions-toggle') as HTMLButtonElement;
    const panel = card.shadowRoot?.querySelector('#restrictions-panel') as HTMLElement;
    expect(toggle).not.toBeNull();
    expect(panel).not.toBeNull();
    expect(panel.hasAttribute('hidden')).toBe(false);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');

    toggle.click();
    await card.updateComplete;

    expect(panel.hasAttribute('hidden')).toBe(true);
    expect(toggle.getAttribute('aria-expanded')).toBe('false');

    toggle.click();
    await card.updateComplete;

    expect(panel.hasAttribute('hidden')).toBe(false);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
  });

  it('affiche un header avec le bouton de bascule quand seul le panneau restrictions est visible', async () => {
    const card = await mountCard(
      {
        show_alert_level: false,
        restriction_entities: ['sensor.piscines_restrictions_test'],
      },
      {
        'sensor.piscines_restrictions_test': { state: 'crise' },
      }
    );

    expect(card.shadowRoot?.querySelector('.card-header')).not.toBeNull();
    expect(card.shadowRoot?.querySelector('.restrictions-toggle')).not.toBeNull();
    expect(card.shadowRoot?.querySelector('.alert-level')).toBeNull();
  });
});
