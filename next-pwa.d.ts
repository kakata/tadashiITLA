declare module 'next-pwa' {
    import { NextConfig } from 'next';

    interface PWAConfig {
        dest: string;
        disable?: boolean;
        register?: boolean;
        scope?: string;
        sw?: string;
        // add other options as needed
    }

    export default function withPWA(config: PWAConfig): (nextConfig: NextConfig) => NextConfig;
}
