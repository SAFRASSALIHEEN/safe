export class DateTimeConverter {
    /**
     * @param datePart The date string, e.g., "2025-06-10"
     * @param timePart The time string, e.g., "19:55:52.785557"
     * @returns An ISO 8601 string, e.g., "2025-06-10T19:55:52.785557Z"
     */
    static toISOString(datePart: string, timePart: string): string {
        // Combine into a string format parsable by Date constructor
        // Adding 'Z' assumes the input time is UTC.
        const combinedString = `${datePart}T${timePart}Z`;

        
        const dateObject = new Date(combinedString);

        // Check for invalid date
        if (isNaN(dateObject.getTime())) {
            console.error("Invalid date or time parts provided:", datePart, timePart);
            
            return ''; 
        }

        const [secondPart, milliPart] = timePart.split(':').pop()!.split('.');
        const fullPrecisionISO = `${datePart}T${timePart.split('.').shift()}.${milliPart.padEnd(6, '0')}Z`;
        
        
        return fullPrecisionISO;
    }
}