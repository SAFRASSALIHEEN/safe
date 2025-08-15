
export class handleReloads {
    static setRelaods =(route:string)=>{
        const handleBeforeUnload = (event: BeforeUnloadEvent) => {
            event.preventDefault(); // Prevent the default navigation/refresh
        
            // Immediately redirect to your desired route
            window.location.href = route;
        
            // Returning a message is generally not needed when immediately redirecting
            // and might be ignored by modern browsers.
            // return 'Leaving will take you to a different page.';
          };
        
          window.addEventListener('beforeunload', handleBeforeUnload);
        
          return () => {
            window.removeEventListener('beforeunload', handleBeforeUnload);
          };
    }
}