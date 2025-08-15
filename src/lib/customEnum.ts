// models/enums.ts
export enum UserType {
  all = 'all',
  sysAdmin = 'sysAdmin',
  sysUser = 'sysUser',
  tenantAdmin = 'tenantAdmin',
  tenantUser = 'tenantUser',
}

export enum UserProduct {
  all = 'all',
  voisekB2C = 'voisekB2C',
  voisekEmpresas = 'voisekEmpresas',
}

export enum UserPermission {
  all = 'all',
  read = 'read',
  write = 'write',
  create = 'create',
  update = 'update',
  delete = 'delete',
}

export function convertIntToUserType(userType: number): UserType {
  switch (userType) {
    case 1:
      return UserType.sysAdmin;
    case 2:
      return UserType.sysUser;
    case 3:
      return UserType.tenantAdmin;
    case 4:
      return UserType.tenantUser;
    default:
      return UserType.tenantUser;
  }
}

export function convertStringToUserProduct(product: string): UserProduct | null {
  switch (product) {
    case 'Voisek B2C':
      return UserProduct.voisekB2C;
    case 'Voisek Empresas':
      return UserProduct.voisekEmpresas;
    default:
      return null;
  }
}