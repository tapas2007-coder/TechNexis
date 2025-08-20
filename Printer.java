public class Printer {
    public static <T> void printElement(T element) {
        System.out.println(element);
    }

    public static void main(String[] args) {
        int x = 5;
        printElement(x);
    }
}
