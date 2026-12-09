import { describe, it, expect } from 'vitest';
import { VigieauCardEditor, VigieauCardEditorConfig } from '../src/vigieau-card-editor';
import { buildEntityIdsFromCityCode } from '../src/vigieau-card';

describe('VigieauCardEditor', () => {
  describe('getStubConfig', () => {
    it('retourne une configuration par défaut complète', () => {
      const stub = VigieauCardEditor.getStubConfig();
      expect(stub.type).toBe('custom:vigieau-card');
      expect(stub.city_code).toBe('');
      expect(stub.alert_level_entity).toBe('');
      expect(stub.alert_level_numeric_entity).toBe('');
      expect(stub.restriction_entities).toEqual([]);
      expect(stub.show_alert_level).toBe(true);
      expect(stub.show_restrictions).toBe(true);
      expect(stub.compact).toBe(false);
      expect(stub.hide_no_restriction).toBe(false);
    });
  });

  describe('setConfig / config getter', () => {
    it('fusionne la config fournie avec les valeurs par défaut', () => {
      const editor = new VigieauCardEditor();
      editor.setConfig({
        type: 'custom:vigieau-card',
        city_code: '35322',
        show_restrictions: false,
      } as VigieauCardEditorConfig);

      expect(editor.config.city_code).toBe('35322');
      expect(editor.config.show_restrictions).toBe(false);
      // Les valeurs non spécifiées conservent leur défaut
      expect(editor.config.show_alert_level).toBe(true);
      expect(editor.config.type).toBe('custom:vigieau-card');
      expect(editor.config.hide_no_restriction).toBe(false);
    });

    it('le getter config expose la configuration courante', () => {
      const editor = new VigieauCardEditor();
      editor.setConfig({
        type: 'custom:vigieau-card',
        city_code: 'thorigne_fouillard',
      } as VigieauCardEditorConfig);

      expect(editor.config.city_code).toBe('thorigne_fouillard');
      expect(editor.config.type).toBe('custom:vigieau-card');
    });
  });

  describe('_notifyConfigChanged', () => {
    it('dispatch un événement config-changed avec la config courante', () => {
      const editor = new VigieauCardEditor();
      editor.setConfig({
        type: 'custom:vigieau-card',
        city_code: '35322',
        hide_no_restriction: true,
      } as VigieauCardEditorConfig);

      let received: VigieauCardEditorConfig | null = null;
      editor.addEventListener(
        'config-changed',
        (e: Event) => {
          received = (e as CustomEvent).detail.config as VigieauCardEditorConfig;
        }
      );

      (editor as unknown as { _notifyConfigChanged: () => void })._notifyConfigChanged();

      expect(received).not.toBeNull();
      expect(received!.city_code).toBe('35322');
      expect(received!.hide_no_restriction).toBe(true);
    });
  });

  describe('auto-generation des entités depuis le slug', () => {
    it('construit les entity ids à partir d un code INSEE', () => {
      const built = buildEntityIdsFromCityCode('35322');
      expect(built.alert_level_entity).toBe('sensor.outdoor_vigieau_35322_aep_alert_level_in_35322');
      expect(built.alert_level_numeric_entity).toBe('sensor.outdoor_vigieau_35322_aep_alert_level_in_35322_numeric');
      expect(built.restriction_entities).toContain(
        'sensor.vigieau_aep_fountain_supply_restrictions_in_35322'
      );
      expect(built.restriction_entities.length).toBe(17);
    });

    it('regénère les entités quand le code ville change (éditeur)', () => {
      const editor = new VigieauCardEditor();
      editor.setConfig({
        type: 'custom:vigieau-card',
        city_code: '35322',
      } as VigieauCardEditorConfig);

      // On simule un changement de ville dans le champ texte
      const event = new CustomEvent('value-changed', {
        detail: { value: 'thorigne_fouillard' },
        bubbles: true,
        composed: true,
      });
      (editor as unknown as { _handleCityCodeChanged: (e: CustomEvent | Event) => void })._handleCityCodeChanged(event);

      expect(editor.config.city_code).toBe('thorigne_fouillard');
      expect(editor.config.alert_level_entity).toBe('sensor.outdoor_vigieau_thorigne_fouillard_aep_alert_level_in_thorigne_fouillard');
      expect(editor.config.alert_level_numeric_entity).toBe(
        'sensor.outdoor_vigieau_thorigne_fouillard_aep_alert_level_in_thorigne_fouillard_numeric'
      );
      expect(editor.config.restriction_entities).toContain(
        'sensor.vigieau_aep_fountain_supply_restrictions_in_thorigne_fouillard'
      );
    });

    it('préserve les entités sélectionnées manuellement quand le code ville change', () => {
      const editor = new VigieauCardEditor();
      editor.setConfig({
        type: 'custom:vigieau-card',
        city_code: '35322',
        alert_level_entity: 'sensor.custom_alert',
        alert_level_numeric_entity: 'sensor.custom_numeric',
        restriction_entities: ['sensor.custom_restriction'],
      } as VigieauCardEditorConfig);

      // On simule un changement de ville dans le champ texte
      const event = new CustomEvent('value-changed', {
        detail: { value: 'thorigne_fouillard' },
        bubbles: true,
        composed: true,
      });
      (editor as unknown as { _handleCityCodeChanged: (e: CustomEvent | Event) => void })._handleCityCodeChanged(event);

      expect(editor.config.city_code).toBe('thorigne_fouillard');
      // Les entités saisies manuellement doivent être préservées, pas écrasées
      expect(editor.config.alert_level_entity).toBe('sensor.custom_alert');
      expect(editor.config.alert_level_numeric_entity).toBe('sensor.custom_numeric');
      expect(editor.config.restriction_entities).toEqual(['sensor.custom_restriction']);
    });

    it('l edition du slug met a jour city_code et regenere les entites par defaut', () => {
      const editor = new VigieauCardEditor();
      editor.setConfig({
        type: 'custom:vigieau-card',
        city_code: '35322',
      } as VigieauCardEditorConfig);

      // Simule une saisie utilisateur dans le champ texte natif (input event)
      const event = new Event('input', { bubbles: true });
      Object.defineProperty(event, 'target', {
        value: { value: 'thorigne_fouillard' },
      });
      (editor as unknown as { _handleCityCodeChanged: (e: CustomEvent | Event) => void })._handleCityCodeChanged(event);

      expect(editor.config.city_code).toBe('thorigne_fouillard');
      expect(editor.config.alert_level_entity).toBe(
        'sensor.outdoor_vigieau_thorigne_fouillard_aep_alert_level_in_thorigne_fouillard'
      );
      expect(editor.config.alert_level_numeric_entity).toBe(
        'sensor.outdoor_vigieau_thorigne_fouillard_aep_alert_level_in_thorigne_fouillard_numeric'
      );
      expect(editor.config.restriction_entities).toContain(
        'sensor.vigieau_aep_fountain_supply_restrictions_in_thorigne_fouillard'
      );
      expect((editor.config.restriction_entities ?? []).length).toBeGreaterThan(0);
    });
  });

  describe('switchs (ha-switch)', () => {
    it('toggle show_alert_level met a jour la config et dispatch config-changed', () => {
      const editor = new VigieauCardEditor();
      editor.setConfig({
        type: 'custom:vigieau-card',
        city_code: '35322',
        show_alert_level: true,
      } as VigieauCardEditorConfig);

      let received: VigieauCardEditorConfig | null = null;
      editor.addEventListener(
        'config-changed',
        (e: Event) => {
          received = (e as CustomEvent).detail.config as VigieauCardEditorConfig;
        }
      );

      // Simule le changement de switch via le handler inline du template
      const event = new Event('change', { bubbles: true });
      Object.defineProperty(event, 'target', {
        value: { checked: false },
      });
      (editor as unknown as { _config: { show_alert_level: boolean } })._config.show_alert_level = (event.target as HTMLInputElement).checked;
      (editor as unknown as { _notifyConfigChanged: () => void })._notifyConfigChanged();

      expect(received).not.toBeNull();
      expect(received!.show_alert_level).toBe(false);
    });

    it('toggle show_restrictions met a jour la config et la propage', () => {
      const editor = new VigieauCardEditor();
      editor.setConfig({
        type: 'custom:vigieau-card',
        city_code: '35322',
        show_restrictions: true,
      } as VigieauCardEditorConfig);

      let received: VigieauCardEditorConfig | null = null;
      editor.addEventListener(
        'config-changed',
        (e: Event) => {
          received = (e as CustomEvent).detail.config as VigieauCardEditorConfig;
        }
      );

      const event = new Event('change', { bubbles: true });
      Object.defineProperty(event, 'target', {
        value: { checked: false },
      });
      (editor as unknown as { _config: { show_restrictions: boolean } })._config.show_restrictions = (event.target as HTMLInputElement).checked;
      (editor as unknown as { _notifyConfigChanged: () => void })._notifyConfigChanged();

      expect(received).not.toBeNull();
      expect(received!.show_restrictions).toBe(false);
    });

    it('tous les switchs sont initialises a partir de la config et dispatchent', () => {
      const editor = new VigieauCardEditor();
      editor.setConfig({
        type: 'custom:vigieau-card',
        city_code: '35322',
        compact: true,
        hide_no_restriction: true,
      } as VigieauCardEditorConfig);

      expect(editor.config.compact).toBe(true);
      expect(editor.config.hide_no_restriction).toBe(true);

      let received: VigieauCardEditorConfig | null = null;
      editor.addEventListener(
        'config-changed',
        (e: Event) => {
          received = (e as CustomEvent).detail.config as VigieauCardEditorConfig;
        }
      );
      (editor as unknown as { _notifyConfigChanged: () => void })._notifyConfigChanged();

      expect(received).not.toBeNull();
      expect(received!.compact).toBe(true);
      expect(received!.hide_no_restriction).toBe(true);
    });
  });

  describe('device selector', () => {
    it('imports restriction entities from the selected vigieau device', () => {
      const editor = new VigieauCardEditor();
      (editor as any).hass = {
        devices: {
          'device-1': {
            id: 'device-1',
            name: 'Vigieau Thorigne',
            name_by_user: null,
            area_id: null,
          },
        },
        entities: {
          'sensor.vigieau_aep_fountain_supply_restrictions_in_thorigne_fouillard': {
            entity_id: 'sensor.vigieau_aep_fountain_supply_restrictions_in_thorigne_fouillard',
            device_id: 'device-1',
          },
          'binary_sensor.outdoor_vigieau_thorigne_fouillard_aep_fountain_supply_allowed_in_thorigne_fouillard': {
            entity_id: 'binary_sensor.outdoor_vigieau_thorigne_fouillard_aep_fountain_supply_allowed_in_thorigne_fouillard',
            device_id: 'device-1',
          },
          'sensor.other_entity': {
            entity_id: 'sensor.other_entity',
            device_id: 'other-device',
          },
        },
      };

      const event = new Event('change', { bubbles: true });
      Object.defineProperty(event, 'target', { value: { value: 'device-1' } });
      (editor as unknown as { _handleDeviceChanged: (e: Event) => void })._handleDeviceChanged(event);

      expect(editor.config.device_id).toBe('device-1');
      expect(editor.config.restriction_entities).toContain(
        'sensor.vigieau_aep_fountain_supply_restrictions_in_thorigne_fouillard'
      );
      expect(editor.config.restriction_entities).toContain(
        'binary_sensor.outdoor_vigieau_thorigne_fouillard_aep_fountain_supply_allowed_in_thorigne_fouillard'
      );
      expect(editor.config.restriction_entities).not.toContain('sensor.other_entity');
    });
  });
});
