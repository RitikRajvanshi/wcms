import { Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment.prod';
import { HttpClient } from '@angular/common/http';
interface Theme {
	id?: number;
	theme_color: string;
	primary_color: string;
	role: string
}

@Injectable({
	providedIn: 'root'
})

export class ThemeServiceService {
	themeSignal = signal<string>("");
	private themes: Theme[] = []; // Store fetched themes
	currentTheme: Theme | undefined;
	constructor(private http: HttpClient) {
		this.loadTheme();

	}

	async loadTheme() {
		try {
			const url = environment.hostUrl + '/shared' + '/getThemes';
			const result: any = await this.http.get(url).toPromise();
			if (result && result.length > 0) {
				this.themes = result;
				this.currentTheme = this.themes[0]; // Default to the first theme
				if (this.currentTheme) {
					this.setTheme(this.currentTheme.theme_color);
				}
				else {
					console.warn("No themes found in the database or invalid data format.");
					this.setTheme("default"); // Fallback if no data
				}
			}
		}
		catch (error) {
			console.error("Error loading themes:", error);
			this.setTheme("default"); // Fallback on error
		}



		// console.log(result, "url");
	}

	setTheme(themeName: string) {
		this.themeSignal.set(themeName);
		this.currentTheme = this.themes.find(theme => theme.theme_color === themeName);
	}

	toggleTheme(themeName: string) {
		this.setTheme(themeName);
	}


	async updateTheme(themeName: string, data: any) {
		try {
			const url = environment.hostUrl + '/shared/' + 'updateTheme';
			this.themeSignal.update(() => themeName);
			await this.http.post(url, data).toPromise();
		}
		catch (err) {
			console.error(err, "err");
		}

	}


}


