"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

// CREATE
export async function createBarang(formData: FormData) {
  const nama = String(formData.get("nama") ?? "").trim();
  const jumlah = Number(formData.get("jumlah") ?? 0);
  const tersedia = formData.get("tersedia") === "on";
  const tanggalMasuk = new Date(String(formData.get("tanggalMasuk")));

  if (!nama || Number.isNaN(jumlah) || Number.isNaN(tanggalMasuk.getTime())) return;

  await prisma.barang.create({ data: { nama, jumlah, tersedia, tanggalMasuk } });
  revalidatePath("/");
}

// UPDATE
export async function updateBarang(id: number, formData: FormData) {
  const nama = String(formData.get("nama") ?? "").trim();
  const jumlah = Number(formData.get("jumlah") ?? 0);
  const tersedia = formData.get("tersedia") === "on";
  const tanggalMasuk = new Date(String(formData.get("tanggalMasuk")));

  if (!nama || Number.isNaN(jumlah) || Number.isNaN(tanggalMasuk.getTime())) return;

  await prisma.barang.update({
    where: { id },
    data: { nama, jumlah, tersedia, tanggalMasuk },
  });
  revalidatePath("/");
  redirect("/");
}

// DELETE
export async function deleteBarang(id: number) {
  await prisma.barang.delete({ where: { id } });
  revalidatePath("/");
}
