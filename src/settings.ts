import { PluginSettingTab, type SettingDefinitionItem, type Setting } from 'obsidian';
import { sponsorsSettingItems, proNoticeKind, renderProValueCard } from './license/github-obsidian';
import { PRO_UI } from './pro';
import type CardQuestionSheetPlugin from './main';
import { helloSettingItems } from './hello/settings';
export class CardQuestionSheetSettingTab extends PluginSettingTab {
 constructor(app: ConstructorParameters<typeof PluginSettingTab>[0], private tool: CardQuestionSheetPlugin) { super(app, tool); }
 getSettingDefinitions(): SettingDefinitionItem[] {
 	// The product rows, then the "More from NoteMods" card (packages/hello).
 	return [...this.productSettingDefinitions(), ...helloSettingItems()];
 }

 productSettingDefinitions(): SettingDefinitionItem[] {
  return [
   {
    name: 'Pro catalog value',
    visible: () => !this.tool.pro || proNoticeKind(this.tool.pro) === 'pitch',
    render: (setting: Setting) => {
     setting.settingEl.empty();
     renderProValueCard(setting.settingEl, {
      pluginId: 'card-question-sheet',
      surface: 'settings',
      detail: PRO_UI.proSummary,
      proFeatures: [
       'Save named page layout presets with custom margins, text size, and answer space',
       'Export question sheets from an entire folder and its subfolders into one PDF',
       'Filter folder exports by an exact tag match before generating the sheet',
      ],
     });
    },
   },
   ...(this.tool.pro ? sponsorsSettingItems(this.tool.pro, PRO_UI) : []),
   { name: 'Page settings', desc: 'Free export uses A4 pages, 48 point margins, 12 point text and 48 points of answer space. Pro page controls and named settings are in the selection preview.' },
  ];
 }
}
