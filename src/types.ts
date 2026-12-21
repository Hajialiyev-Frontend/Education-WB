export type DeviceStatus="Aktiv"|"Nasaz"|"Şəbəkədən ayrılıb";
export type Device={id:string;name:string;room:string;category:string;status:DeviceStatus;lastActive:string;note?:string};
export type Room={id:string;name:string;floor:string};