declare module 'zstd-codec' {
    const factory: () => Promise<{
        Simple: new () => {
            decompress: (input: Uint8Array) => Uint8Array;
        };
    }>;
    export default factory;
}

declare module '*.csv' {
    const content: string;
    export default content;
}