import type { Device, Room } from "./types";

export const initialRooms: Room[] = [
  { id: "Room-15", name: "15-ci otaq", floor: "1-ci mərtəbə" },
  { id: "Room-16", name: "16-cı otaq", floor: "1-ci mərtəbə" },
  { id: "Room-17", name: "17-ci otaq", floor: "2-ci mərtəbə" },
  { id: "Room-18", name: "18-ci otaq", floor: "2-ci mərtəbə" }
];

export const initialDevices: Device[] = initialRooms.flatMap((room) => {
  const roomNumber = room.id.slice(-2);
  const devices: Device[] = [
    {
      id: `PC-${roomNumber}-T01`,
      name: "Müəllim kompüteri",
      room: room.id,
      category: "Kompüter",
      status: "Aktiv",
      lastActive: new Date().toISOString()
    },
    {
      id: `PR-${roomNumber}-P01`,
      name: "Proyektor",
      room: room.id,
      category: "Proyektor",
      status: "Aktiv",
      lastActive: new Date().toISOString()
    }
  ];

  for (let i = 1; i <= 20; i++) {
    const status = i === 7 ? "Nasaz" : i === 12 ? "Şəbəkədən ayrılıb" : "Aktiv";
    const daysAgo = i === 12 ? 6 : i === 7 ? 2 : 0;
    devices.push({
      id: `PC-${roomNumber}-S${String(i).padStart(2, "0")}`,
      name: `Şagird kompüteri ${String(i).padStart(2, "0")}`,
      room: room.id,
      category: "Kompüter",
      status,
      lastActive: new Date(Date.now() - daysAgo * 86400000).toISOString(),
      ...(status === "Nasaz" ? { note: "Texniki yoxlama tələb olunur" } : {}),
      ...(status === "Şəbəkədən ayrılıb" ? { note: "Şəbəkə bağlantısı yoxlanılmalıdır" } : {})
    } as Device);
  }
  return devices;
});
