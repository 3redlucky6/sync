import { App, PluginSettingTab, Setting } from 'obsidian';
import SynclocationPlugin from './main';

export interface SynclocationSettings {
	mySetting: string;
}

export const DEFAULT_SETTINGS: SynclocationSettings = {
	mySetting: 'default',
};

export class SynclocationSettingTab extends PluginSettingTab {
	plugin: SynclocationPlugin;

	constructor(app: App, plugin: SynclocationPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;

		containerEl.empty();

		new Setting(containerEl)
			.setName('Settings #1')
			.setDesc("It's a secret")
			.addText((text) =>
				text
					.setPlaceholder('Enter your secret')
					.setValue(this.plugin.settings.mySetting)
					.onChange(async (value) => {
						this.plugin.settings.mySetting = value;
						await this.plugin.saveSettings();
					}),
			);
	}
}
