#!/usr/bin/env python3
"""Pengerjaan otomatis seblak: buat prompt satu kotak + cek anomali sebelum kirim."""
import json, sys
MENU=[
(1,"Kerupuk Bawang","Rp 2.000 /bungkus"),(2,"Kerupuk Keong","Rp 2.000 /bungkus"),
(3,"Kerupuk Bunga","Rp 2.000 /bungkus"),(4,"Kerupuk Oren","Rp 2.000 /bungkus"),
(5,"Kerupuk Tersanjung","Rp 2.000 /bungkus"),(6,"Kerupuk Mawar","Rp 2.000 /bungkus"),
(7,"Kerupuk Udang","Rp 2.000 /bungkus"),(8,"Kerupuk Bibir","Rp 2.000 /bungkus"),
(9,"Kerupuk Kedat","Rp 2.000 /bungkus"),(10,"Kerupuk Jengkol","Rp 2.000 /bungkus"),
(11,"Kerupuk Rafael","Rp 2.000 /bungkus"),(12,"Mie Kuah","Rp 2.000"),
(13,"Mie Telur","Rp 2.000"),(14,"Mie Kuning","Rp 2.000"),(15,"Mie Bihun","Rp 2.000"),
(16,"Mie Kecil","Rp 1.000"),(17,"Cimolika Cabe","Rp 2.000"),(18,"Cimolika Geprek","Rp 2.000"),
(19,"Cimolika Bulat","Rp 2.000"),(20,"Otak-Otak Kering","Rp 2.000"),(21,"Batagor Ikan","Rp 2.000"),
(22,"Makaroni","Rp 2.000"),(23,"Telur Ayam","Rp 3.000"),(24,"Pilus Cabe","Rp 1.000 /bungkus"),
(25,"Siomay Kering","Rp 2.000"),(26,"Babangi Gurilem","Rp 2.000"),
(27,"Pilus Cikur","Rp 1.000 /bungkus"),(28,"Cuanki Bulat","Rp 2.000"),
(29,"Cuanki Geprek","Rp 2.000"),(30,"Cuanki Lidah","Rp 2.000")]
SELESAI=[1,2,5,8]
def prompt(nomor):
    n,nama,harga=[m for m in MENU if m[0]==nomor][0]
    return (f"Satu kotak {nama}: mentah sesuai foto, klip plastik 15x10 tiduran datar rapi sejajar "
    f"ditumpuk klip merah kelihatan, label atas depan tengah TOPPING {nama} {harga} persis PDF, "
    "realistis close up besar, jangan ada anomali, jangan ada penjepit/sendok/capit, "
    "jangan topping lain tercampur, bukan berdiri, bukan matang, vertikal 9:16")
if __name__=="__main__":
    berikut=[m for m in MENU if m[0] not in SELESAI][0]
    print(json.dumps({"selesai":SELESAI,"berikutnya":berikut,"prompt_otomatis":prompt(berikut[0]),
    "cek_sebelum_kirim":["tidak ada penjepit/sendok/capit","isi tidak tercampur","bungkus tiduran rapi",
    "label persis PDF di atas depan","mentah sesuai foto","kotak sebelah kosong tidak terisi","isi sama persis foto referensi ukuran bentuk warna","close up mengikuti gambar yang ditunjuk"]},
    ensure_ascii=False,indent=2))
