import catalogJson from '../../unisysdz-apps/catalog/index.json';
import { PackageFormat, RemoteRepoApp, SoftwarePackage } from '../types/os';

export const DEFAULT_APPS_REPO_URL =
  'https://github.com/slimanisalim/unisysdz-apps';

export const DEFAULT_APPS_CATALOG_URL =
  'https://raw.githubusercontent.com/slimanisalim/unisysdz-apps/main/catalog/index.json';

interface RawCatalogApp {
  id: string;
  name: string;
  publisher: string;
  category: SoftwarePackage['category'];
  format: PackageFormat;
  version: string;
  size_mb: number;
  license: string;
  asset_file: string;
  manifest_path: string;
  sha256: string;
  permissions: string[];
  description_en: string;
  description_ar: string;
}

export const INITIAL_GITHUB_REPO_APPS: RemoteRepoApp[] = (
  catalogJson.apps as RawCatalogApp[]
).map((app) => ({
  id: app.id,
  name: app.name,
  publisher: app.publisher,
  category: app.category,
  format: app.format,
  version: app.version,
  sizeMb: app.size_mb,
  license: app.license,
  assetFile: app.asset_file,
  manifestPath: app.manifest_path,
  sha256: app.sha256,
  descriptionEn: app.description_en,
  descriptionAr: app.description_ar,
  permissions: app.permissions,
  // External GitHub apps are never pre-installed in the base UniSysDz ISO
  installed: false,
}));

export const APPS_CATALOG_JSON_TEXT = JSON.stringify(catalogJson, null, 2);
