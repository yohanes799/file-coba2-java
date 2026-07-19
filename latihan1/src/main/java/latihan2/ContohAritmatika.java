/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package latihan2;

/**
 *
 * @author ASUS
 */
import java.util.Scanner;


public class ContohAritmatika {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Aritmatika aritmatika = new Aritmatika();
        double a1, a2;
        String lagi;

        do {
            System.out.println("Contoh Aritmatika");
            System.out.print("Ketik angka I  : ");
            a1 = scanner.nextDouble();
            System.out.print("Ketik angka II : ");
            a2 = scanner.nextDouble();
            System.out.println();

            System.out.println(a1 + " + " + a2 + " = " + aritmatika.tambah(a1, a2));
            System.out.println(a1 + " - " + a2 + " = " + aritmatika.kurang(a1, a2));
            System.out.println(a1 + " x " + a2 + " = " + aritmatika.kali(a1, a2));
            System.out.println(a1 + " : " + a2 + " = " + aritmatika.bagi(a1, a2));

            scanner.nextLine(); // Membersihkan buffer

            do {
                System.out.print("Apakah menghitung lagi (Y/T)? ");
                lagi = scanner.nextLine();
            } while (!lagi.equalsIgnoreCase("Y") && !lagi.equalsIgnoreCase("T"));

        } while (lagi.equalsIgnoreCase("Y"));
    }
}
