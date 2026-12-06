
    export type RemoteKeys = 'remote/Remote';
    type PackageType<T> = T extends 'remote/Remote' ? typeof import('remote/Remote') :any;