export type KidBadge = {
  label: string;
  background: string;
  color: string;
};

export type KidParent = {
  name: string;
  relation: string;
  status: "active" | "pending";
  avatarBackground: string;
  avatarColor: string;
};

export type Kid = {
  id: string;
  name: string;
  age: number;
  classroom: string;
  parentsCount: number;
  avatarBackground: string;
  avatarColor: string;
  badge?: KidBadge;
  birthDate: string;
  enrollmentDate: string;
  allergies: string;
  parents: KidParent[];
};

const motherAvatar = { avatarBackground: "#C9B6E8", avatarColor: "#fff" };
const fatherAvatar = { avatarBackground: "#A9C7E8", avatarColor: "#fff" };

export const kids: Kid[] = [
  {
    id: "1",
    name: "Mateo Fernández",
    age: 3,
    classroom: "Soles",
    parentsCount: 2,
    avatarBackground: "#A9D9E8",
    avatarColor: "#1F7A93",
    badge: { label: "MANÍ", background: "#FBD8CC", color: "#D9684A" },
    birthDate: "12 mar 2022",
    enrollmentDate: "feb 2025",
    allergies:
      "Alergia al maní. Evitar frutos secos. Lleva inhalador en la mochila.",
    parents: [
      {
        name: "Lucía Fernández",
        relation: "Mamá · activa",
        status: "active",
        ...motherAvatar,
      },
      {
        name: "Diego Fernández",
        relation: "Papá · invitación enviada",
        status: "pending",
        ...fatherAvatar,
      },
    ],
  },
  {
    id: "2",
    name: "Sofía Méndez",
    age: 2,
    classroom: "Soles",
    parentsCount: 1,
    avatarBackground: "#F4B8CC",
    avatarColor: "#C44A7A",
    birthDate: "8 ago 2023",
    enrollmentDate: "mar 2025",
    allergies: "Sin alergias ni notas registradas.",
    parents: [
      {
        name: "Valeria Méndez",
        relation: "Mamá · activa",
        status: "active",
        ...motherAvatar,
      },
    ],
  },
  {
    id: "3",
    name: "Benjamín Ruiz",
    age: 3,
    classroom: "Soles",
    parentsCount: 2,
    avatarBackground: "#B9DEC4",
    avatarColor: "#3E8B62",
    birthDate: "21 ene 2022",
    enrollmentDate: "feb 2025",
    allergies: "Sin alergias ni notas registradas.",
    parents: [
      {
        name: "Camila Ruiz",
        relation: "Mamá · activa",
        status: "active",
        ...motherAvatar,
      },
      {
        name: "Andrés Ruiz",
        relation: "Papá · activo",
        status: "active",
        ...fatherAvatar,
      },
    ],
  },
  {
    id: "4",
    name: "Valentina Soto",
    age: 2,
    classroom: "Soles",
    parentsCount: 0,
    avatarBackground: "#F4DC8E",
    avatarColor: "#9A7B1E",
    badge: { label: "VINCULAR", background: "#F9D2DE", color: "#C56486" },
    birthDate: "3 may 2023",
    enrollmentDate: "abr 2025",
    allergies: "Sin alergias ni notas registradas.",
    parents: [],
  },
  {
    id: "5",
    name: "Tomás Díaz",
    age: 3,
    classroom: "Soles",
    parentsCount: 1,
    avatarBackground: "#C9B6E8",
    avatarColor: "#7B5FC0",
    badge: { label: "LACTOSA", background: "#FBD8CC", color: "#D9684A" },
    birthDate: "17 nov 2022",
    enrollmentDate: "ene 2025",
    allergies: "Intolerancia a la lactosa. Ofrecer alternativa sin lácteos.",
    parents: [
      {
        name: "Paula Díaz",
        relation: "Mamá · activa",
        status: "active",
        ...motherAvatar,
      },
    ],
  },
  {
    id: "6",
    name: "Emma Castro",
    age: 2,
    classroom: "Soles",
    parentsCount: 1,
    avatarBackground: "#F4B8CC",
    avatarColor: "#C44A7A",
    birthDate: "29 jun 2023",
    enrollmentDate: "mar 2025",
    allergies: "Sin alergias ni notas registradas.",
    parents: [
      {
        name: "Marina Castro",
        relation: "Mamá · activa",
        status: "active",
        ...motherAvatar,
      },
    ],
  },
  {
    id: "7",
    name: "Lucas Romero",
    age: 3,
    classroom: "Soles",
    parentsCount: 1,
    avatarBackground: "#A9D9E8",
    avatarColor: "#1F7A93",
    birthDate: "5 feb 2022",
    enrollmentDate: "feb 2025",
    allergies: "Sin alergias ni notas registradas.",
    parents: [
      {
        name: "Florencia Romero",
        relation: "Mamá · activa",
        status: "active",
        ...motherAvatar,
      },
    ],
  },
  {
    id: "8",
    name: "Olivia Vega",
    age: 2,
    classroom: "Soles",
    parentsCount: 1,
    avatarBackground: "#B9DEC4",
    avatarColor: "#3E8B62",
    birthDate: "12 sep 2023",
    enrollmentDate: "abr 2025",
    allergies: "Sin alergias ni notas registradas.",
    parents: [
      {
        name: "Natalia Vega",
        relation: "Mamá · activa",
        status: "active",
        ...motherAvatar,
      },
    ],
  },
];

export function formatParentsCount(count: number): string {
  if (count === 0) return "sin padres vinculados";
  if (count === 1) return "1 padre vinculado";
  return `${count} padres vinculados`;
}

export function getKidById(id: string): Kid | undefined {
  return kids.find((kid) => kid.id === id);
}
