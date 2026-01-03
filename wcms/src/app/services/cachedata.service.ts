import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class CachedataService {
  private cache: Map<string, any> = new Map(); // Initialize cache as a Map

  constructor(private http: HttpClient) { }

  // // Generate a cache key based on URL and request data
  private generateCacheKey(url: string, data?: object): string {
    return data ? `${url}:${JSON.stringify(data)}` : url; // Simple cache key generation
  }


  //for get service
  getWithCache(url: string): Observable<any> {
    // Check if the data is already cached
    if (this.cache.has(url)) {
      console.log(`Cache hit for URL: ${url}`);

      // get the value (array of objects) that saved in Map();
      return of(this.cache.get(url)); // Return the cached data as an observable
    }
    console.log(`Cache miss for URL: ${url}. Fetching from server...`, this.cache);

    // If not cached, make the HTTP request
    return this.http.get(url).pipe(
      tap(data => {
        //key as url and data as value in Map()
        this.cache.set(url, data); // Cache the response
      }),
    );
  }

    //for post service
  postWithCache(url: string, data: object): Observable<any> {
    const cacheKey = this.generateCacheKey(url, data);
    // Check if the data is already cached
    if (this.cache.has(cacheKey)) {
      console.log(cacheKey, "cacheKey");

      console.log(`Cache hit for URL: ${url} with data: ${JSON.stringify(data)}`);
      console.log(this.cache, "cacheKey");
  
      // Return the cached data as an observable
      return of(this.cache.get(cacheKey));
    }
  
    console.log(`Cache miss for URL: ${url} with data: ${JSON.stringify(data)}. Fetching from server...`);
  
    // If not cached, make the POST request
    return this.http.post(url, data).pipe(
      tap(response => {
        // Cache the response
        this.cache.set(cacheKey, response);
        console.log(this.cache, "this.cache");

      })
    );
  }

// Optional: Method to clear cache for a specific key
clearCache(url: string, data?:any): void {
  const cacheKey = this.generateCacheKey(url, data);
  if (this.cache.has(url) || this.cache.has(cacheKey)) {
    this.cache.delete(url); // Remove the cached item
    this.cache.delete(cacheKey); 
    console.log(`Cache cleared for URL: ${url}`);
  }
}

  // Clear the entire cache
  clearAllCache() {
    this.cache.clear();
  }


}
