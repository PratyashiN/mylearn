import java.util.*;

class Result {

    public static int solve(SinglyLinkedListNode A, SinglyLinkedListNode B) {
        final int MOD = 10007;
        Map<Integer, Integer> freq = new HashMap<>();

        // Count frequency of elements in Linked List A
        SinglyLinkedListNode temp = A;
        while (temp != null) {
            freq.put(temp.data, freq.getOrDefault(temp.data, 0) + 1);
            temp = temp.next;
        }

        // Compute product for elements of B found in A
        long product = 1;
        boolean found = false;

        SinglyLinkedListNode curr = B;
        while (curr != null) {
            if (freq.containsKey(curr.data)) {
                found = true;
                int count = freq.get(curr.data);
                for (int i = 0; i < count; i++) {
                    product = (product * curr.data) % MOD;
                }
            }
            curr = curr.next;
        }

        return found ? (int) product : 0;
    }
}

// Definition for singly linked list node
class SinglyLinkedListNode {
    int data;
    SinglyLinkedListNode next;
    SinglyLinkedListNode(int d) {
        data = d;
        next = null;
    }
}
