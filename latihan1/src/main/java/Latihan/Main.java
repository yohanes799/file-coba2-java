/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package Latihan;

/**
 *
 * @author ASUS
 */
import java.util.Scanner;

public class Main {
    public static void main(String[] args){
         // Scanner untuk input pengguna
        Scanner input = new Scanner(System.in);

        // Meminta pengguna memasukkan harga barang
        System.out.print("Masukkan harga barang pertama: Rp");
        double barang1 = input.nextDouble();

        System.out.print("Masukkan harga barang kedua: Rp");
        double barang2 = input.nextDouble();

        System.out.print("Masukkan harga barang ketiga: Rp");
        double barang3 = input.nextDouble();

        // Menghitung total belanja
        double totalBelanja = barang1 + barang2 + barang3;
        double diskon = 0;

        // Menentukan besaran diskon
        if (totalBelanja > 1000000) {
            diskon = totalBelanja * 0.20; // 20% diskon
        } else if (totalBelanja > 500000) {
            diskon = totalBelanja * 0.10; // 10% diskon
        }

        // Menghitung total yang harus dibayar setelah diskon
        double totalSetelahDiskon = totalBelanja - diskon;

        // Menampilkan hasil
        System.out.println("\nTotal belanja: Rp" + totalBelanja);
        System.out.println("Diskon: Rp" + diskon);
        System.out.println("Total yang harus dibayar: Rp" + totalSetelahDiskon);

        // Menutup Scanner
        input.close();
    }
}
