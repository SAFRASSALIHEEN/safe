export class ExtractDateTime {

    static extractDateTime(isoString: string): { date: string, time: string } {
        const dateObject = new Date(isoString);

        // Date components for "Month Dayth, Year" format
        const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
        const date = dateObject.toLocaleDateString('en-US', options);

        // Time components for AM/PM format (no change from your original logic)
        let hours = dateObject.getHours();
        const minutes = dateObject.getMinutes().toString().padStart(2, '0');
        const ampm = hours >= 12 ? 'PM' : 'AM';

        // Convert to 12-hour format
        hours = hours % 12;
        hours = hours ? hours : 12; // The hour '0' should be '12'

        // Pad hours with leading zero if needed for consistent formatting (e.g., 01:05 AM)
        const formattedHours = hours.toString().padStart(2, '0');

        const time = `${formattedHours}:${minutes} ${ampm}`;

        return { date, time };
    }
}