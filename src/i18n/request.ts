import { LocalCookies, LocalStorage } from "@/constants/localService";
import { getRequestConfig } from "next-intl/server";
import { cookies } from "next/headers";

export default getRequestConfig(async()=>{
    const cookieLocale = (await cookies()).get(LocalCookies.localeLanguage)?.value || "es-MX";
    const locale = cookieLocale;

    return {
        locale,
        messages :(await import (`../messages/${locale}.json`)).default,
    }
})