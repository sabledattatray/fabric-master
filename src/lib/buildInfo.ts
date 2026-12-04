export interface PublicBuildInfo {
  appVersion: string;
  commitHash: string;
  buildDate: string;
  calculationEngineVersion: string;
}

declare const __BUILD_INFO__: PublicBuildInfo | undefined;

export const BUILD_INFO: PublicBuildInfo =
  typeof __BUILD_INFO__ !== "undefined"
    ? __BUILD_INFO__
    : {
        appVersion: "5.0.1",
        commitHash: "dev",
        buildDate: "2026-12-04T00:00:00.000Z",
        calculationEngineVersion: "4.0.2026.10",
      };
