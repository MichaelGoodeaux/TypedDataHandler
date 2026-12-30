export function formatNumber(number: number, decimalPlaces: number = 2): number {
  return Number(number.toFixed(decimalPlaces));
  }

  // new Date('2023-07-24') is midnight UTC, which is still the previous day west of Greenwich.
  // The date is therefore read in UTC by default. Pass 'local' to get the day in the user's own time zone.
  export function formatDate(date: Date, format: string = 'yyyy-MM-dd', timeZone: 'UTC' | 'local' = 'UTC'): string {
    const useLocal = timeZone === 'local';
    const year = (useLocal ? date.getFullYear() : date.getUTCFullYear()).toString();
    const month = ((useLocal ? date.getMonth() : date.getUTCMonth()) + 1).toString().padStart(2, '0');
    const day = (useLocal ? date.getDate() : date.getUTCDate()).toString().padStart(2, '0');
  
    return format
      .replace('yyyy', year)
      .replace('MM', month)
      .replace('dd', day);
  }
  
  export function serializeData(data: any): string {
    return JSON.stringify(data);
  }
  
  export function deserializeData(jsonString: string): any {
    return JSON.parse(jsonString);
  }
  