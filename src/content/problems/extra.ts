import { java, PLAIN_STARTER, type Problem } from '../model';

/**
 * December 2026 additions: new final-style String and array programs, error-fixing tasks,
 * method and recursion tracing, and three new midterm papers (flowchart, program, output trace).
 * Every sample output here is produced by the reference solution and checked in CI.
 */

const LINE_STARTER = java`
  import java.util.Scanner;

  public class Main {
      public static void main(String[] args) {
          Scanner sc = new Scanner(System.in);
          String s = sc.nextLine();
          // write your solution here

      }
  }
`;

const TWO_LINE_STARTER = java`
  import java.util.Scanner;

  public class Main {
      public static void main(String[] args) {
          Scanner sc = new Scanner(System.in);
          String first = sc.nextLine();
          String second = sc.nextLine();
          // write your solution here

      }
  }
`;

const ARRAY_STARTER = java`
  import java.util.Scanner;

  public class Main {
      public static void main(String[] args) {
          Scanner sc = new Scanner(System.in);
          int n = sc.nextInt();
          int[] arr = new int[n];
          for (int i = 0; i < n; i++) {
              arr[i] = sc.nextInt();
          }
          // write your solution here

      }
  }
`;

const SCANNER_STARTER = java`
  import java.util.Scanner;

  public class Main {
      public static void main(String[] args) {
          Scanner sc = new Scanner(System.in);
          // write your solution here

      }
  }
`;

const TRACE_STATEMENT = 'Trace the program and write the exact output in order. Work it out on paper first, then type every printed line.';
const TRACE_HINTS = [
  'Make a small table with one column per variable and update it line by line.',
  'When a method is called, open a new box for its own variables. Parameters are copies of the values passed in, but an array parameter points to the same array.',
  'For recursion, keep a stack: the lines after the recursive call run on the way back, starting from the deepest call.',
];
const FIX_HINTS_TAIL = [
  'Check every line for a missing semicolon, a wrong type, a wrong method header or a misspelled name. Java is case-sensitive.',
  'For the missing parts, count how many characters each row needs and compare your loop bounds with the expected output.',
];
const FLOW_STATEMENT = 'Implement a complete Java program from the flowchart. Use `double` where a decimal result is possible. The program takes no input — every value is given in the flowchart. A PRINT box with commas prints its parts separated by single spaces.';
const FLOW_HINTS = [
  'Every rectangle at the top becomes a variable declaration. Values written with a decimal point (like 5.0 or 0.0) should be double.',
  'Each diamond is an if. The TRUE arrow is the if-block and the FALSE arrow is the else-block. An arrow that goes back up to a diamond is a while loop.',
  'Follow the arrows in order and write one statement per box. PRINT boxes become System.out.println(...).',
];

// ============================================================ STRINGS
export const extraStringProblems: Problem[] = [
  {
    id: 'st-password-check', title: 'Password Strength Report',
    topic: 'strings', kind: 'code', difficulty: 'Practice', marks: 8,
    statement: 'A student portal accepts a password only if it follows **all** of these rules:\n- It has at least 8 characters\n- It has at least one uppercase letter and one lowercase letter\n- It has at least one digit\n- It has at least one special character from `@`, `#`, `$` and `%`\n\nRead the password and print `Strong Password` if every rule is followed. Otherwise print `Weak Password`, then print every missing rule on its own line, in the same order as the sample.',
    samples: [
      { input: 'Java@2025', output: 'Strong Password' },
      { input: 'code25', output: 'Weak Password\nMissing: 8 characters\nMissing: uppercase letter\nMissing: special character' },
    ],
    tests: ['Ab1@efgh', 'ABCDEFGH', '12345678%', 'aB3#', 'abcdefgh'],
    starter: LINE_STARTER,
    solution: java`
      import java.util.Scanner;

      public class Main {
          public static void main(String[] args) {
              Scanner sc = new Scanner(System.in);
              String pass = sc.nextLine();
              boolean upper = false, lower = false, digit = false, special = false;

              for (int i = 0; i < pass.length(); i++) {
                  char ch = pass.charAt(i);
                  if (ch >= 'A' && ch <= 'Z') {
                      upper = true;
                  } else if (ch >= 'a' && ch <= 'z') {
                      lower = true;
                  } else if (ch >= '0' && ch <= '9') {
                      digit = true;
                  } else if (ch == '@' || ch == '#' || ch == '$' || ch == '%') {
                      special = true;
                  }
              }

              if (pass.length() >= 8 && upper && lower && digit && special) {
                  System.out.println("Strong Password");
              } else {
                  System.out.println("Weak Password");
                  if (pass.length() < 8) System.out.println("Missing: 8 characters");
                  if (!upper) System.out.println("Missing: uppercase letter");
                  if (!lower) System.out.println("Missing: lowercase letter");
                  if (!digit) System.out.println("Missing: digit");
                  if (!special) System.out.println("Missing: special character");
              }
          }
      }
    `,
    hints: ['Keep one boolean flag per rule and set it while you walk through the characters once.', 'After the loop, check the length and every flag. Print the missing rules in a fixed order.'],
    plan: ['Create four boolean flags, all false.', 'Loop over the characters and switch on the flag that matches each character.', 'If the length is at least 8 and every flag is true, print Strong Password.', 'Otherwise print Weak Password and one line for each rule that failed.'],
    tags: ['string', 'charAt', 'boolean flags'],
  },
  {
    id: 'st-zigzag-cipher', title: 'Zigzag Shift Cipher',
    topic: 'strings', kind: 'code', difficulty: 'Exam', marks: 10,
    statement: 'Read a line of text, then an integer **K** (1 to 25) on the next line. Hide the message with these rules:\n- A letter at an **even index** moves K places **forward** in the alphabet\n- A letter at an **odd index** moves K places **backward** in the alphabet\n- The alphabet is circular: after `z` comes `a`, and before `a` comes `z`\n- Uppercase stays uppercase and lowercase stays lowercase\n- Any character that is not a letter stays the same, but it still uses up its index\n\nPrint the hidden message.',
    samples: [
      { input: 'Java 17\n3', output: 'Mxyx 17', note: 'J (index 0) moves 3 forward to M, a (index 1) moves 3 backward to x.' },
      { input: 'xyz-ABC\n2', output: 'zwb-CZE' },
    ],
    tests: ['Hello World\n1', 'aZ\n25', 'Zebra Crossing!\n13'],
    starter: SCANNER_STARTER,
    solution: java`
      import java.util.Scanner;

      public class Main {
          public static void main(String[] args) {
              Scanner sc = new Scanner(System.in);
              String s = sc.nextLine();
              int k = sc.nextInt();
              String result = "";

              for (int i = 0; i < s.length(); i++) {
                  char ch = s.charAt(i);
                  int shift = k;
                  if (i % 2 != 0) {
                      shift = 26 - k;
                  }
                  if (ch >= 'a' && ch <= 'z') {
                      ch = (char) ((ch - 'a' + shift) % 26 + 'a');
                  } else if (ch >= 'A' && ch <= 'Z') {
                      ch = (char) ((ch - 'A' + shift) % 26 + 'A');
                  }
                  result += ch;
              }
              System.out.println(result);
          }
      }
    `,
    hints: ['Moving K places backward is the same as moving 26 - K places forward.', 'Turn a letter into 0–25 with ch - \'a\', add the shift, take % 26, then add \'a\' back and cast to char.'],
    plan: ['Read the text with nextLine() and K with nextInt().', 'For each index, choose the shift: K for even indices, 26 - K for odd ones.', 'Shift lowercase and uppercase letters separately with % 26; copy other characters unchanged.', 'Print the new String.'],
    tags: ['string', 'cipher', 'char arithmetic'],
  },
  {
    id: 'st-time-24h', title: '12-Hour Time to 24-Hour Time',
    topic: 'strings', kind: 'code', difficulty: 'Practice', marks: 8,
    statement: 'Read a time in **12-hour format** as a String. It is always written as `hh:mmAM` or `hh:mmPM`. Print the same time in **24-hour format** (`HH:MM`), then print how many minutes have passed since midnight.\n\nRemember that 12 AM is hour 00 and 12 PM is hour 12.',
    restrictions: ['Do not use Integer.parseInt() — build the numbers from the digit characters.'],
    rules: { forbidCalls: ['Integer.parseInt'] },
    samples: [
      { input: '07:45PM', output: '19:45\nMinutes passed = 1185' },
      { input: '12:05AM', output: '00:05\nMinutes passed = 5' },
    ],
    tests: ['12:30PM', '01:00AM', '11:59PM', '12:00AM', '09:09AM'],
    starter: LINE_STARTER,
    solution: java`
      import java.util.Scanner;

      public class Main {
          public static void main(String[] args) {
              Scanner sc = new Scanner(System.in);
              String time = sc.nextLine();

              int hour = (time.charAt(0) - '0') * 10 + (time.charAt(1) - '0');
              int minute = (time.charAt(3) - '0') * 10 + (time.charAt(4) - '0');

              if (hour == 12) {
                  hour = 0;
              }
              if (time.charAt(5) == 'P') {
                  hour += 12;
              }

              String result = "";
              if (hour < 10) {
                  result += "0";
              }
              result += hour + ":" + time.charAt(3) + time.charAt(4);
              System.out.println(result);
              System.out.println("Minutes passed = " + (hour * 60 + minute));
          }
      }
    `,
    hints: ['A digit character becomes a number with ch - \'0\'.', 'Change hour 12 to 0 first, then add 12 for PM. That handles both 12 AM and 12 PM.'],
    tags: ['string', 'charAt', 'time'],
  },
  {
    id: 'st-sentence-palindrome', title: 'Sentence Palindrome with First Mismatch',
    topic: 'strings', kind: 'code', difficulty: 'Practice', marks: 8,
    statement: 'Read a sentence and check whether its **letters** read the same from both ends. Ignore spaces, digits and symbols, and treat uppercase and lowercase as the same.\n\nPrint `Palindrome` if they do. Otherwise print `Not a Palindrome`, then the **first pair of letters** (in lowercase) that do not match, as `First mismatch: x and y`.',
    samples: [
      { input: 'Never odd or even!', output: 'Palindrome' },
      { input: 'Race a bar', output: 'Not a Palindrome\nFirst mismatch: c and b', note: 'The letters are raceabar. r–r and a–a match, then c and b do not.' },
    ],
    tests: ['A man, a plan, a canal: Panama', 'ab', 'x', 'Step on no pets', 'Hello'],
    starter: LINE_STARTER,
    solution: java`
      import java.util.Scanner;

      public class Main {
          public static void main(String[] args) {
              Scanner sc = new Scanner(System.in);
              String s = sc.nextLine();
              String clean = "";

              for (int i = 0; i < s.length(); i++) {
                  char ch = s.charAt(i);
                  if (ch >= 'A' && ch <= 'Z') {
                      ch = (char) (ch + 32);
                  }
                  if (ch >= 'a' && ch <= 'z') {
                      clean += ch;
                  }
              }

              int left = 0, right = clean.length() - 1;
              while (left < right && clean.charAt(left) == clean.charAt(right)) {
                  left++;
                  right--;
              }

              if (left >= right) {
                  System.out.println("Palindrome");
              } else {
                  System.out.println("Not a Palindrome");
                  System.out.println("First mismatch: " + clean.charAt(left) + " and " + clean.charAt(right));
              }
          }
      }
    `,
    hints: ['First build a clean String that holds only lowercase letters.', 'Move one index from the left and one from the right while the letters match. If they meet, every pair matched.'],
    tags: ['string', 'palindrome', 'two pointers'],
  },
  {
    id: 'st-reverse-even-words', title: 'Reverse the Even-Length Words',
    topic: 'strings', kind: 'code', difficulty: 'Practice', marks: 8,
    statement: 'Read a sentence whose words are separated by exactly one space. Reverse only the words whose length is **even**. Words of odd length stay the same, and the order of the words does not change. Print the new sentence.',
    restrictions: ['Do not use split().'],
    rules: { forbidCalls: ['split'] },
    samples: [
      { input: 'java is my favourite code', output: 'avaj si ym favourite edoc' },
      { input: 'We can do it', output: 'eW can od ti' },
    ],
    tests: ['a', 'ab cd efg', 'Hello World Java', 'level up now'],
    starter: LINE_STARTER,
    solution: java`
      import java.util.Scanner;

      public class Main {
          public static void main(String[] args) {
              Scanner sc = new Scanner(System.in);
              String s = sc.nextLine() + " ";
              String result = "", word = "", reversed = "";

              for (int i = 0; i < s.length(); i++) {
                  char ch = s.charAt(i);
                  if (ch != ' ') {
                      word = word + ch;
                      reversed = ch + reversed;
                  } else {
                      if (result.length() > 0) {
                          result += " ";
                      }
                      if (word.length() % 2 == 0) {
                          result += reversed;
                      } else {
                          result += word;
                      }
                      word = "";
                      reversed = "";
                  }
              }
              System.out.println(result);
          }
      }
    `,
    hints: ['Build each word and its reverse at the same time: word + ch and ch + reversed.', 'A space means the word is complete. Adding one extra space to the input makes the last word complete too.'],
    tags: ['string', 'words', 'reverse'],
  },
  {
    id: 'st-pattern-positions', title: 'Every Position of a Pattern',
    topic: 'strings', kind: 'code', difficulty: 'Exam', marks: 10,
    statement: 'Read a text on the first line and a pattern on the second line. Print **every index** of the text where the pattern starts, then the total number of matches. Matches **can overlap**. If the pattern never appears, print `Not Found`.',
    restrictions: ['Do not use indexOf(), contains() or substring().'],
    rules: { forbidCalls: ['indexOf', 'contains', 'substring'] },
    samples: [
      { input: 'abababa\naba', output: 'Found at: 0 2 4\nTotal = 3' },
      { input: 'programming\njava', output: 'Not Found' },
    ],
    tests: ['aaaa\naa', 'mississippi\nss', 'abc\nabcd', 'hello\nh'],
    starter: TWO_LINE_STARTER,
    solution: java`
      import java.util.Scanner;

      public class Main {
          public static void main(String[] args) {
              Scanner sc = new Scanner(System.in);
              String text = sc.nextLine();
              String pattern = sc.nextLine();
              String positions = "";
              int total = 0;

              for (int i = 0; i <= text.length() - pattern.length(); i++) {
                  boolean match = true;
                  for (int j = 0; j < pattern.length(); j++) {
                      if (text.charAt(i + j) != pattern.charAt(j)) {
                          match = false;
                          break;
                      }
                  }
                  if (match) {
                      positions += " " + i;
                      total++;
                  }
              }

              if (total == 0) {
                  System.out.println("Not Found");
              } else {
                  System.out.println("Found at:" + positions);
                  System.out.println("Total = " + total);
              }
          }
      }
    `,
    hints: ['Try every starting index i from 0 to text.length() - pattern.length().', 'From each start, compare the pattern character by character and stop at the first difference.'],
    tags: ['string', 'nested loop', 'search'],
  },
  {
    id: 'st-expand-counts', title: 'Expand Letter Counts',
    topic: 'strings', kind: 'code', difficulty: 'Exam', marks: 10,
    statement: 'A message was shortened by writing each letter once, followed by how many times it should appear. Read the short form and print the **full message**, then its **length**. Every letter is followed by a whole number, which can have **more than one digit**.',
    restrictions: ['Do not use Integer.parseInt().'],
    rules: { forbidCalls: ['Integer.parseInt'] },
    samples: [
      { input: 'a3b1c12', output: 'aaabcccccccccccc\nLength = 16' },
      { input: 'J2v10', output: 'JJvvvvvvvvvv\nLength = 12' },
    ],
    tests: ['x1', 'a10b2', 'q4w1e3', 'Z2y11'],
    starter: LINE_STARTER,
    solution: java`
      import java.util.Scanner;

      public class Main {
          public static void main(String[] args) {
              Scanner sc = new Scanner(System.in);
              String s = sc.nextLine();
              String result = "";
              int i = 0;

              while (i < s.length()) {
                  char letter = s.charAt(i);
                  i++;
                  int count = 0;
                  while (i < s.length() && s.charAt(i) >= '0' && s.charAt(i) <= '9') {
                      count = count * 10 + (s.charAt(i) - '0');
                      i++;
                  }
                  for (int j = 0; j < count; j++) {
                      result += letter;
                  }
              }
              System.out.println(result);
              System.out.println("Length = " + result.length());
          }
      }
    `,
    hints: ['Read one letter, then keep reading digits and build the count with count * 10 + digit.', 'Add the letter count times, then continue from the next letter.'],
    tags: ['string', 'digits in a string', 'decoding'],
  },
  {
    id: 'st-evaluate-plus-minus', title: 'Evaluate a Plus-Minus Expression',
    topic: 'strings', kind: 'code', difficulty: 'Exam', marks: 10,
    statement: 'Read a mathematical expression and print its value as `Result = value`. The expression contains:\n- Whole numbers (single or multi-digit, like 7, 30, 100)\n- The symbols `+` and `-`\n- No spaces, no parentheses and no other symbols\n\nThe expression may start with a minus sign.',
    restrictions: ['Do not use Integer.parseInt().'],
    rules: { forbidCalls: ['Integer.parseInt'] },
    samples: [
      { input: '12+7-30+5', output: 'Result = -6' },
      { input: '-100+45-5+70', output: 'Result = 10' },
    ],
    tests: ['7', '-7-3', '100-200+300-400', '0+0', '999+1'],
    starter: LINE_STARTER,
    solution: java`
      import java.util.Scanner;

      public class Main {
          public static void main(String[] args) {
              Scanner sc = new Scanner(System.in);
              String s = sc.nextLine();
              int result = 0, number = 0, sign = 1;

              for (int i = 0; i < s.length(); i++) {
                  char ch = s.charAt(i);
                  if (ch >= '0' && ch <= '9') {
                      number = number * 10 + (ch - '0');
                  } else {
                      result += sign * number;
                      number = 0;
                      if (ch == '+') {
                          sign = 1;
                      } else {
                          sign = -1;
                      }
                  }
              }
              result += sign * number;
              System.out.println("Result = " + result);
          }
      }
    `,
    hints: ['Build the current number digit by digit and remember the sign written before it.', 'When a new sign arrives, the number before it is complete: add sign * number to the result. Add the last number after the loop.'],
    tags: ['string', 'digits in a string', 'expression'],
  },
  {
    id: 'st-shopping-list', title: 'Shopping List Report',
    topic: 'strings', kind: 'code', difficulty: 'Exam', marks: 10,
    statement: 'A shop keeps its shopping list as one String in the form `item=price,item=price,...`. Read the list and print the **total price**, the **most expensive item** and the **cheapest item**.\n- Item names contain only letters\n- Prices are whole numbers (single or multi-digit)\n- There are no spaces\n- If two items have the same price, keep the one that comes first',
    restrictions: ['Do not use Integer.parseInt() or split().'],
    rules: { forbidCalls: ['Integer.parseInt', 'split'] },
    samples: [
      { input: 'pen=15,book=120,bag=850,ruler=15', output: 'Total = 1000\nMost expensive: bag (850)\nCheapest: pen (15)', note: 'ruler also costs 15, but pen comes first.' },
      { input: 'tea=20', output: 'Total = 20\nMost expensive: tea (20)\nCheapest: tea (20)' },
    ],
    tests: ['a=1,b=2,c=3', 'rice=500,oil=500,salt=20', 'x=999', 'mango=120,apple=80,litchi=300,guava=80'],
    starter: LINE_STARTER,
    solution: java`
      import java.util.Scanner;

      public class Main {
          public static void main(String[] args) {
              Scanner sc = new Scanner(System.in);
              String list = sc.nextLine() + ",";
              String name = "", maxName = "", minName = "";
              int price = 0, total = 0, max = -1, min = -1;
              boolean readingPrice = false;

              for (int i = 0; i < list.length(); i++) {
                  char ch = list.charAt(i);
                  if (ch == '=') {
                      readingPrice = true;
                  } else if (ch == ',') {
                      total += price;
                      if (max == -1 || price > max) {
                          max = price;
                          maxName = name;
                      }
                      if (min == -1 || price < min) {
                          min = price;
                          minName = name;
                      }
                      name = "";
                      price = 0;
                      readingPrice = false;
                  } else if (readingPrice) {
                      price = price * 10 + (ch - '0');
                  } else {
                      name += ch;
                  }
              }

              System.out.println("Total = " + total);
              System.out.println("Most expensive: " + maxName + " (" + max + ")");
              System.out.println("Cheapest: " + minName + " (" + min + ")");
          }
      }
    `,
    hints: ['Characters before = belong to the name; digits after = build the price.', 'A comma means one item is complete. Add an extra comma at the end of the input so the last item is handled the same way.'],
    plan: ['Append a comma to the input.', 'Walk the characters: before = build the name, after = build the price digit by digit.', 'At each comma, add to the total and update the max and min (strict > and < keep the first one on a tie).', 'Reset name and price, then print the three lines.'],
    tags: ['string', 'digits in a string', 'max and min'],
  },
  {
    id: 'st-word-frequency', title: 'Word Frequency Report',
    topic: 'strings', kind: 'code', difficulty: 'Exam', marks: 10,
    statement: 'Read a sentence and print **how many times each word appears**, one word per line as `word count`.\n- Print the words in the order in which they first appear\n- Uppercase and lowercase letters are treated as the same\n- Every word is printed in lowercase\n- The words are separated by exactly one space',
    restrictions: ['Do not use split().'],
    rules: { forbidCalls: ['split'] },
    samples: [
      { input: 'The cat and the Dog and THE bird', output: 'the 3\ncat 1\nand 2\ndog 1\nbird 1' },
      { input: 'Go go GO', output: 'go 3' },
    ],
    tests: ['one', 'A a b B a', 'red blue red green blue red'],
    starter: LINE_STARTER,
    solution: java`
      import java.util.Scanner;

      public class Main {
          public static void main(String[] args) {
              Scanner sc = new Scanner(System.in);
              String s = sc.nextLine().toLowerCase() + " ";

              int spaces = 0;
              for (int i = 0; i < s.length(); i++) {
                  if (s.charAt(i) == ' ') {
                      spaces++;
                  }
              }
              String[] words = new String[spaces];
              int[] count = new int[spaces];
              int total = 0;
              String word = "";

              for (int i = 0; i < s.length(); i++) {
                  char ch = s.charAt(i);
                  if (ch != ' ') {
                      word += ch;
                  } else {
                      int found = -1;
                      for (int j = 0; j < total; j++) {
                          if (words[j].equals(word)) {
                              found = j;
                          }
                      }
                      if (found == -1) {
                          words[total] = word;
                          count[total] = 1;
                          total++;
                      } else {
                          count[found]++;
                      }
                      word = "";
                  }
              }

              for (int i = 0; i < total; i++) {
                  System.out.println(words[i] + " " + count[i]);
              }
          }
      }
    `,
    hints: ['Convert the sentence to lowercase first, and add a space at the end so the last word is complete.', 'Keep a String array of distinct words and a parallel int array of counts. Compare words with equals(), not ==.'],
    tags: ['string', 'String array', 'frequency'],
  },
  {
    id: 'st-binary-add', title: 'Add Two Binary Strings',
    topic: 'strings', kind: 'code', difficulty: 'Exam', marks: 10,
    statement: 'Read two binary numbers as two Strings, one per line. Print their **sum in binary**, then the same sum in **decimal**.\n- The inputs contain only the digits 0 and 1\n- The two inputs can have different lengths\n- Add digit by digit from the right, the same way you add by hand',
    restrictions: ['Do not use Integer.parseInt(), Integer.toBinaryString() or any other conversion method.'],
    rules: { forbidCalls: ['Integer.parseInt', 'Integer.toBinaryString', 'Integer.valueOf'] },
    samples: [
      { input: '1011\n111', output: 'Sum in binary = 10010\nSum in decimal = 18', note: '1011 is 11 and 111 is 7; 11 + 7 = 18.' },
      { input: '1\n1', output: 'Sum in binary = 10\nSum in decimal = 2' },
      { input: '0\n101', output: 'Sum in binary = 101\nSum in decimal = 5' },
    ],
    tests: ['11111\n1', '1010\n1010', '0\n0', '100000\n11'],
    starter: TWO_LINE_STARTER,
    solution: java`
      import java.util.Scanner;

      public class Main {
          public static void main(String[] args) {
              Scanner sc = new Scanner(System.in);
              String a = sc.nextLine();
              String b = sc.nextLine();
              String result = "";
              int i = a.length() - 1, j = b.length() - 1, carry = 0;

              while (i >= 0 || j >= 0 || carry > 0) {
                  int sum = carry;
                  if (i >= 0) {
                      sum += a.charAt(i) - '0';
                      i--;
                  }
                  if (j >= 0) {
                      sum += b.charAt(j) - '0';
                      j--;
                  }
                  result = (sum % 2) + result;
                  carry = sum / 2;
              }

              int decimal = 0;
              for (int k = 0; k < result.length(); k++) {
                  decimal = decimal * 2 + (result.charAt(k) - '0');
              }
              System.out.println("Sum in binary = " + result);
              System.out.println("Sum in decimal = " + decimal);
          }
      }
    `,
    hints: ['Use one index for each String, both starting at the last character, plus a carry.', 'Keep looping while either String has digits left or the carry is 1. Put each new digit at the front of the result.'],
    tags: ['string', 'binary', 'carry'],
  },
];

// ============================================================ ARRAYS
export const extraArrayProblems: Problem[] = [
  {
    id: 'ar-sunlit-buildings', title: 'Buildings That Get Sunlight',
    topic: 'arrays', kind: 'code', difficulty: 'Practice', marks: 8,
    statement: 'Input: n, then the heights of n buildings standing in a row. The sun is on the **right side**. A building gets sunlight only if it is **taller than every building on its right**, so the last building always does.\n\nPrint the heights of the buildings that get sunlight from left to right, then `Total = count`.',
    samples: [
      { input: '7\n7 10 4 8 3 5 2', output: '10 8 5 2\nTotal = 4', note: '7 is blocked by 10, 4 by 8 and 3 by 5.' },
      { input: '3\n3 6 6', output: '6\nTotal = 1', note: 'The first 6 is not taller than the last 6.' },
    ],
    tests: ['1\n5', '5\n1 2 3 4 5', '5\n5 4 3 2 1', '6\n4 4 4 4 4 4'],
    starter: ARRAY_STARTER,
    solution: java`
      import java.util.Scanner;

      public class Main {
          public static void main(String[] args) {
              Scanner sc = new Scanner(System.in);
              int n = sc.nextInt();
              int[] arr = new int[n];
              for (int i = 0; i < n; i++) {
                  arr[i] = sc.nextInt();
              }

              String out = "";
              int total = 0;
              for (int i = 0; i < arr.length; i++) {
                  boolean sunlight = true;
                  for (int j = i + 1; j < arr.length; j++) {
                      if (arr[j] >= arr[i]) {
                          sunlight = false;
                          break;
                      }
                  }
                  if (sunlight) {
                      if (total > 0) out += " ";
                      out += arr[i];
                      total++;
                  }
              }
              System.out.println(out);
              System.out.println("Total = " + total);
          }
      }
    `,
    hints: ['For each building, check every building to its right.', 'If any of them is equal or taller, this building is blocked.'],
    tags: ['array', 'nested loop'],
  },
  {
    id: 'ar-balance-index', title: 'Balance Index',
    topic: 'arrays', kind: 'code', difficulty: 'Exam', marks: 10,
    statement: 'Input: n (n > 2), then the n array elements. Find every index i where the **sum of the elements to the left** of i equals the **sum of the elements to the right** of i. The element at i is not part of either sum. Index 0 and the last index are never valid.\n\nPrint all valid indices separated by spaces, or `Not Applicable` if there are none.',
    samples: [
      { input: '6\n3 1 4 9 2 6', output: '3', note: '3 + 1 + 4 = 8 = 2 + 6' },
      { input: '4\n5 0 0 5', output: '1 2' },
    ],
    tests: ['3\n1 2 3', '5\n1 1 1 1 1', '7\n2 -1 3 0 2 1 1', '3\n4 9 4'],
    starter: ARRAY_STARTER,
    solution: java`
      import java.util.Scanner;

      public class Main {
          public static void main(String[] args) {
              Scanner sc = new Scanner(System.in);
              int n = sc.nextInt();
              int[] arr = new int[n];
              for (int i = 0; i < n; i++) {
                  arr[i] = sc.nextInt();
              }

              String out = "";
              for (int i = 1; i < arr.length - 1; i++) {
                  int left = 0, right = 0;
                  for (int j = 0; j < i; j++) {
                      left += arr[j];
                  }
                  for (int j = i + 1; j < arr.length; j++) {
                      right += arr[j];
                  }
                  if (left == right) {
                      if (out.length() > 0) out += " ";
                      out += i;
                  }
              }
              if (out.length() == 0) {
                  System.out.println("Not Applicable");
              } else {
                  System.out.println(out);
              }
          }
      }
    `,
    hints: ['Only indices 1 to n - 2 can be valid.', 'For each one, add up the left part and the right part with two separate loops.'],
    tags: ['array', 'nested loop', 'sums'],
  },
  {
    id: 'ar-best-window', title: 'Best Window of k Elements',
    topic: 'arrays', kind: 'code', difficulty: 'Exam', marks: 10,
    statement: 'Input: n, then the n array elements, then a positive integer k. Find the **maximum sum of k consecutive elements**. Print it as `Maximum sum = value`, then `Starting indices:` followed by **every** starting index that gives this sum.\n\nIf k is greater than n, print `Not Applicable`. Your program must also work when every element is negative.',
    samples: [
      { input: '7\n4 2 7 1 8 3 5\n3', output: 'Maximum sum = 16\nStarting indices: 2 4', note: 'The sums of 3 in a row are 13, 10, 16, 12 and 16.' },
      { input: '3\n-3 -1 -2\n1', output: 'Maximum sum = -1\nStarting indices: 1' },
      { input: '2\n1 2\n3', output: 'Not Applicable' },
    ],
    tests: ['5\n1 1 1 1 1\n2', '4\n9 -9 9 -9\n2', '1\n5\n1', '6\n2 8 1 9 0 7\n6'],
    starter: ARRAY_STARTER,
    solution: java`
      import java.util.Scanner;

      public class Main {
          public static void main(String[] args) {
              Scanner sc = new Scanner(System.in);
              int n = sc.nextInt();
              int[] arr = new int[n];
              for (int i = 0; i < n; i++) {
                  arr[i] = sc.nextInt();
              }
              int k = sc.nextInt();

              if (k > arr.length) {
                  System.out.println("Not Applicable");
              } else {
                  int max = 0;
                  String indices = "";
                  for (int i = 0; i <= arr.length - k; i++) {
                      int sum = 0;
                      for (int j = i; j < i + k; j++) {
                          sum += arr[j];
                      }
                      if (i == 0 || sum > max) {
                          max = sum;
                          indices = "" + i;
                      } else if (sum == max) {
                          indices += " " + i;
                      }
                  }
                  System.out.println("Maximum sum = " + max);
                  System.out.println("Starting indices: " + indices);
              }
          }
      }
    `,
    hints: ['Try every start index from 0 to n - k and add the next k elements.', 'Let the first window set the maximum, so that negative arrays also work. On a tie, append the index.'],
    tags: ['array', 'window', 'max'],
  },
];

export const extraArrayBuildProblems: Problem[] = [
  {
    id: 'ab-merge-sorted', title: 'Merge Two Sorted Arrays',
    topic: 'array-build', kind: 'code', difficulty: 'Practice', marks: 8,
    statement: 'Input: n, then n elements of array a, then m, then m elements of array b. Both arrays are already sorted in **ascending order**. Create a new array that holds all n + m elements in ascending order and print it, separated by spaces.',
    restrictions: ['Do not sort the new array — fill it in order by comparing the front elements of a and b.'],
    rules: { forbidCalls: ['Arrays.sort'] },
    samples: [
      { input: '4\n2 5 9 14\n3\n1 5 10', output: '1 2 5 5 9 10 14' },
      { input: '2\n4 6\n3\n1 2 3', output: '1 2 3 4 6' },
    ],
    tests: ['1\n1\n2\n2 3', '3\n1 1 1\n2\n1 1', '0\n2\n5 6', '3\n-5 0 5\n3\n-6 1 7'],
    starter: SCANNER_STARTER,
    solution: java`
      import java.util.Scanner;

      public class Main {
          public static void main(String[] args) {
              Scanner sc = new Scanner(System.in);
              int n = sc.nextInt();
              int[] a = new int[n];
              for (int i = 0; i < n; i++) a[i] = sc.nextInt();
              int m = sc.nextInt();
              int[] b = new int[m];
              for (int i = 0; i < m; i++) b[i] = sc.nextInt();

              int[] c = new int[n + m];
              int i = 0, j = 0;
              for (int k = 0; k < c.length; k++) {
                  if (j == m || (i < n && a[i] <= b[j])) {
                      c[k] = a[i];
                      i++;
                  } else {
                      c[k] = b[j];
                      j++;
                  }
              }

              String out = "";
              for (int k = 0; k < c.length; k++) {
                  if (k > 0) out += " ";
                  out += c[k];
              }
              System.out.println(out);
          }
      }
    `,
    hints: ['Keep one index for a and one for b. Each step, copy the smaller front element and move that index.', 'When one array is used up, keep copying from the other.'],
    tags: ['array', 'merge', 'two indices'],
  },
  {
    id: 'ab-rank-array', title: 'Rank of Every Element',
    topic: 'array-build', kind: 'code', difficulty: 'Exam', marks: 10,
    statement: 'Input: n, then the n array elements. Create a new array rank where `rank[i]` is the number of elements that are **strictly smaller** than `arr[i]`. Print the rank array separated by spaces.\n\nThen print `Matching indices:` followed by every index i where `rank[i]` equals i, or `No match` if there is none.',
    samples: [
      { input: '5\n40 10 30 10 50', output: '3 0 2 0 4\nMatching indices: 2 4', note: '10, 30 and 10 are smaller than 40, so rank[0] = 3.' },
      { input: '3\n5 5 5', output: '0 0 0\nMatching indices: 0' },
      { input: '2\n2 1', output: '1 0\nNo match' },
    ],
    tests: ['1\n7', '4\n4 3 2 1', '5\n-1 -1 0 0 9', '6\n1 2 3 4 5 6'],
    starter: ARRAY_STARTER,
    solution: java`
      import java.util.Scanner;

      public class Main {
          public static void main(String[] args) {
              Scanner sc = new Scanner(System.in);
              int n = sc.nextInt();
              int[] arr = new int[n];
              for (int i = 0; i < n; i++) {
                  arr[i] = sc.nextInt();
              }

              int[] rank = new int[n];
              for (int i = 0; i < n; i++) {
                  for (int j = 0; j < n; j++) {
                      if (arr[j] < arr[i]) {
                          rank[i]++;
                      }
                  }
              }

              String out = "", matches = "";
              for (int i = 0; i < n; i++) {
                  if (i > 0) out += " ";
                  out += rank[i];
                  if (rank[i] == i) {
                      matches += " " + i;
                  }
              }
              System.out.println(out);
              if (matches.length() == 0) {
                  System.out.println("No match");
              } else {
                  System.out.println("Matching indices:" + matches);
              }
          }
      }
    `,
    hints: ['For each element, a nested loop counts how many elements are smaller.', 'While printing the rank array, collect every index where rank[i] == i.'],
    tags: ['array', 'nested loop', 'new array'],
  },
  {
    id: 'ab-next-greater', title: 'Next Greater Element',
    topic: 'array-build', kind: 'code', difficulty: 'Exam', marks: 10,
    statement: 'Input: n, then n **positive** integers. For every element, find the **first element to its right that is greater** than it. Store these in a new array next, where `next[i]` is -1 if there is no greater element on the right.\n\nPrint the next array separated by spaces, then `No greater element: count`.',
    samples: [
      { input: '6\n4 9 2 6 5 8', output: '9 -1 6 8 8 -1\nNo greater element: 2', note: 'For 2, the first bigger element on its right is 6.' },
      { input: '3\n7 3 1', output: '-1 -1 -1\nNo greater element: 3' },
      { input: '3\n1 2 3', output: '2 3 -1\nNo greater element: 1' },
    ],
    tests: ['1\n10', '5\n2 2 2 3 1', '6\n1 6 2 5 3 4'],
    starter: ARRAY_STARTER,
    solution: java`
      import java.util.Scanner;

      public class Main {
          public static void main(String[] args) {
              Scanner sc = new Scanner(System.in);
              int n = sc.nextInt();
              int[] arr = new int[n];
              for (int i = 0; i < n; i++) {
                  arr[i] = sc.nextInt();
              }

              int[] next = new int[n];
              int none = 0;
              for (int i = 0; i < n; i++) {
                  next[i] = -1;
                  for (int j = i + 1; j < n; j++) {
                      if (arr[j] > arr[i]) {
                          next[i] = arr[j];
                          break;
                      }
                  }
                  if (next[i] == -1) {
                      none++;
                  }
              }

              String out = "";
              for (int i = 0; i < n; i++) {
                  if (i > 0) out += " ";
                  out += next[i];
              }
              System.out.println(out);
              System.out.println("No greater element: " + none);
          }
      }
    `,
    hints: ['Set next[i] to -1 first, then search to the right starting at i + 1.', 'Stop at the first bigger element with break — later ones do not count.'],
    tags: ['array', 'nested loop', 'break', 'new array'],
  },
];

export const extraSortingProblems: Problem[] = [
  {
    id: 'so-evens-up-odds-down', title: 'Evens Up, Odds Down',
    topic: 'sorting', kind: 'code', difficulty: 'Exam', marks: 10,
    statement: 'Input: n, then the n array elements. Rearrange the array so that all **even numbers come first in ascending order**, followed by all **odd numbers in descending order**. Print the array separated by spaces.',
    restrictions: ['Do not use Arrays.sort() — write the sorting loops yourself.'],
    rules: { forbidCalls: ['Arrays.sort'] },
    samples: [
      { input: '6\n7 4 9 2 6 3', output: '2 4 6 9 7 3' },
      { input: '3\n5 1 8', output: '8 5 1' },
    ],
    tests: ['4\n1 3 5 7', '4\n8 6 4 2', '5\n-3 -4 5 0 -1', '1\n9'],
    starter: ARRAY_STARTER,
    solution: java`
      import java.util.Scanner;

      public class Main {
          public static void main(String[] args) {
              Scanner sc = new Scanner(System.in);
              int n = sc.nextInt();
              int[] arr = new int[n];
              for (int i = 0; i < n; i++) {
                  arr[i] = sc.nextInt();
              }

              for (int i = 0; i < n - 1; i++) {
                  for (int j = 0; j < n - 1 - i; j++) {
                      boolean firstEven = arr[j] % 2 == 0;
                      boolean secondEven = arr[j + 1] % 2 == 0;
                      boolean swap = false;
                      if (!firstEven && secondEven) {
                          swap = true;
                      } else if (firstEven && secondEven && arr[j] > arr[j + 1]) {
                          swap = true;
                      } else if (!firstEven && !secondEven && arr[j] < arr[j + 1]) {
                          swap = true;
                      }
                      if (swap) {
                          int temp = arr[j];
                          arr[j] = arr[j + 1];
                          arr[j + 1] = temp;
                      }
                  }
              }

              String out = "";
              for (int i = 0; i < n; i++) {
                  if (i > 0) out += " ";
                  out += arr[i];
              }
              System.out.println(out);
          }
      }
    `,
    hints: ['Use bubble sort, but change the rule that decides when two neighbours swap.', 'Swap when an odd number is before an even one, when two evens are not ascending, or when two odds are not descending.'],
    tags: ['sorting', 'bubble sort', 'custom order'],
  },
];

// ============================================================ METHODS: FIX THE CODE
function fixProblem(o: { id: string; title: string; what: string; broken: string; solution: string; example: string; fixes: string[] }): Problem {
  return {
    id: o.id, title: o.title,
    topic: 'methods', kind: 'code', difficulty: 'Exam', marks: 5,
    statement: `The program in the editor is meant to print ${o.what}. It has **4 errors** and **2 missing parts** (shown as \`______\`). Fix the errors and fill in the missing parts so that the program prints exactly the expected output.\n\nThe broken program is already loaded in the editor. Press **Run** to see the first compile error.`,
    samples: [{ input: '' }],
    starter: o.broken,
    solution: o.solution,
    hints: [`One of the errors is given for free: ${o.example}`, ...FIX_HINTS_TAIL],
    plan: o.fixes,
    tags: ['fix the code', 'method', 'nested loop', 'pattern'],
  };
}

export const extraMethodProblems: Problem[] = [
  fixProblem({
    id: 'me-fix-hollow-triangle', title: 'Fix the Code — Hollow Number Triangle',
    what: 'a **right-justified hollow triangle** of height n, where the border of each row shows the row number',
    example: 'line 2 should be `public static void main(String args []) {`.',
    broken: java`
      public class A {
         public static void main(String args) {
            int n = 5
            printTriangle(n);
         }
         public static int printTriangle(int n) {
            for (int row = 1; row < n; row++) {
               for (int sp = 1; sp <= ______; sp++) {
                  System.out.print(" ");
               }
               for (int col = 1; col <= row; col++) {
                  if (col == 1 || ______ || row == n) {
                     System.out.print(row);
                  } else {
                     System.out.print(" ");
                  }
               }
               System.out.println();
            }
         }
      }
    `,
    solution: java`
      public class A {
         public static void main(String args []) {
            int n = 5;
            printTriangle(n);
         }
         public static void printTriangle(int n) {
            for (int row = 1; row <= n; row++) {
               for (int sp = 1; sp <= n - row; sp++) {
                  System.out.print(" ");
               }
               for (int col = 1; col <= row; col++) {
                  if (col == 1 || col == row || row == n) {
                     System.out.print(row);
                  } else {
                     System.out.print(" ");
                  }
               }
               System.out.println();
            }
         }
      }
    `,
    fixes: ['Line 2: main needs an array parameter — String args [].', 'Line 3: add the missing semicolon.', 'Line 6: the method returns nothing, so its type is void, not int.', 'Line 7: row <= n, otherwise the last row is never printed.', 'Line 8 (missing): the spaces run up to n - row.', 'Line 12 (missing): the right border is col == row.'],
  }),
  fixProblem({
    id: 'me-fix-x-pattern', title: 'Fix the Code — X Pattern',
    what: 'an **X shape** of stars inside an n by n square',
    example: 'line 2 should be `public static void main(String [] args) {`.',
    broken: java`
      public class B {
         public static main(String [] args) {
            int N = 5;
            printX(n);
         }
         public static void printX(n) {
            for (int r = 1; r <= n; r++) {
               for (int c = 1; c <= ______; c++) {
                  if (c == r || ______) {
                     System.out.print("*");
                  } else {
                     System.out.print(" ");
                  }
               }
               System.out.printLn();
            }
         }
      }
    `,
    solution: java`
      public class B {
         public static void main(String [] args) {
            int n = 5;
            printX(n);
         }
         public static void printX(int n) {
            for (int r = 1; r <= n; r++) {
               for (int c = 1; c <= n; c++) {
                  if (c == r || c == n - r + 1) {
                     System.out.print("*");
                  } else {
                     System.out.print(" ");
                  }
               }
               System.out.println();
            }
         }
      }
    `,
    fixes: ['Line 2: main needs the return type void.', 'Line 3: the variable must be n (lowercase) because line 4 uses n.', 'Line 6: the parameter needs its type — int n.', 'Line 15: println, with a lowercase l.', 'Line 8 (missing): every row has n columns.', 'Line 9 (missing): the second diagonal is c == n - r + 1.'],
  }),
  fixProblem({
    id: 'me-fix-pyramid', title: 'Fix the Code — Number Pyramid',
    what: 'a **number pyramid** of height n',
    example: 'line 6 should be `public static void printPyramid(int n) {` (main can only call static methods directly).',
    broken: java`
      public class C {
         public static void main(String [] args) {
            int n = 4.0;
            printPyramid(n);
         }
         public void printPyramid(int n) {
            for (int r = 1; r <= n; r++) {
               for (int s = 1; s <= ______; s++) {
                  System.out.print(" ");
               }
               for (int c = 1; c <= r; c--) {
                  System.out.print(C);
               }
               for (int c = ______; c >= 1; c--) {
                  System.out.print(c);
               }
               System.out.println();
            }
         }
      }
    `,
    solution: java`
      public class C {
         public static void main(String [] args) {
            int n = 4;
            printPyramid(n);
         }
         public static void printPyramid(int n) {
            for (int r = 1; r <= n; r++) {
               for (int s = 1; s <= n - r; s++) {
                  System.out.print(" ");
               }
               for (int c = 1; c <= r; c++) {
                  System.out.print(c);
               }
               for (int c = r - 1; c >= 1; c--) {
                  System.out.print(c);
               }
               System.out.println();
            }
         }
      }
    `,
    fixes: ['Line 6: the method must be static.', 'Line 3: 4.0 is a double and cannot be stored in an int — use 4.', 'Line 11: the counting-up loop needs c++, not c--.', 'Line 12: the variable is c (lowercase).', 'Line 8 (missing): the spaces run up to n - r.', 'Line 14 (missing): the counting-down part starts at r - 1.'],
  }),
  fixProblem({
    id: 'me-fix-bit-triangle', title: 'Fix the Code — Alternating 1/0 Triangle',
    what: 'a **triangle of alternating 1s and 0s**, where each row is one character shorter than the row above',
    example: 'line 9 should be `System.out.print(bit(r, c));` (the arguments need a comma).',
    broken: java`
      public class D {
         public static void main(String [] args) {
            int n = 5;
            printPattern(n);
         }
         public static void printPattern(int n) {
            for (int r = 0; r <= n; r++) {
               for (int c = 1; c <= ______; c++) {
                  System.out.print(bit(r c));
               }
               System.out.println();
            }
         }
         public static bit(int r, int c) {
            if (______ == 0) {
               return 1;
            }
            return "0";
         }
      }
    `,
    solution: java`
      public class D {
         public static void main(String [] args) {
            int n = 5;
            printPattern(n);
         }
         public static void printPattern(int n) {
            for (int r = 1; r <= n; r++) {
               for (int c = 1; c <= n - r + 1; c++) {
                  System.out.print(bit(r, c));
               }
               System.out.println();
            }
         }
         public static int bit(int r, int c) {
            if ((r + c) % 2 == 0) {
               return 1;
            }
            return 0;
         }
      }
    `,
    fixes: ['Line 9: the two arguments need a comma — bit(r, c).', 'Line 7: rows start at 1, not 0, otherwise an extra row is printed.', 'Line 14: bit returns a number, so its return type is int.', 'Line 18: return the int 0, not the String "0".', 'Line 8 (missing): row r has n - r + 1 characters.', 'Line 15 (missing): the condition is (r + c) % 2 == 0.'],
  }),
];

// ============================================================ TRACING (final)
function trace(o: { id: string; title: string; topic: Problem['topic']; difficulty: Problem['difficulty']; marks?: number; solution: string; tags: string[] }): Problem {
  return { id: o.id, title: o.title, topic: o.topic, kind: 'trace-output', difficulty: o.difficulty, marks: o.marks ?? 5, statement: TRACE_STATEMENT, strict: true, samples: [{ input: '' }], solution: o.solution, hints: TRACE_HINTS, tags: o.tags };
}

export const extraTraceProblems: Problem[] = [
  trace({
    id: 'rc-trace-subtract', title: 'Recursion with a Helper — Subtracting on the Way Back', topic: 'recursion', difficulty: 'Practice', tags: ['recursion tracing', 'helper method'],
    solution: java`
      public class Main{
         public static void main(String [] args){
            m1(2);
         }
         public static int m1(int n){
            int x = 3;
            if (n < 6){
               x = m1(n+1) - m2(x+n);
               System.out.println(x);
            }
            return x;
         }
         public static int m2(int a){
            int x = a * 2 - a % 3;
            return x + a / 2;
         }
      }
    `,
  }),
  trace({
    id: 'me-trace-shared-array', title: 'An Array Changed Inside a Method', topic: 'methods', difficulty: 'Practice', tags: ['method tracing', 'array parameter'],
    solution: java`
      public class Main{
         public static void main(String [] args){
            int [] arr = {4, 7, 1, 8};
            int k = 2;
            int s = change(arr, k);
            System.out.println(k + " " + s);
            for (int i = 0; i < arr.length; i++){
               System.out.println(arr[i]);
            }
         }
         public static int change(int [] a, int k){
            int sum = 0;
            for (int i = 0; i < a.length; i++){
               a[i] = a[i] * k - i;
               k++;
               sum += a[i];
            }
            return sum;
         }
      }
    `,
  }),
  trace({
    id: 'st-trace-twist', title: 'A String Method Called Three Times', topic: 'strings', difficulty: 'Practice', tags: ['String tracing', 'method'],
    solution: java`
      public class Main{
         public static void main(String [] args){
            String s = "TRACE";
            for (int i = 1; i <= 3; i++){
               s = twist(s, i);
               System.out.println(s);
            }
         }
         public static String twist(String s, int k){
            String r = "";
            for (int i = s.length() - 1; i >= 0; i -= k){
               r = r + s.charAt(i);
            }
            return r + s.charAt(0);
         }
      }
    `,
  }),
  trace({
    id: 'me-trace-divides', title: 'Nested Loops Calling a Method', topic: 'methods', difficulty: 'Practice', tags: ['method tracing', 'nested loop'],
    solution: java`
      public class Main{
         public static void main(String [] args){
            int t = 0;
            for (int i = 1; i <= 3; i++){
               for (int j = i; j <= 4; j += 2){
                  t = t + f(i, j);
               }
               System.out.println(t);
            }
            System.out.println(f(t, 3));
         }
         public static int f(int a, int b){
            if (a % b == 0){
               return a / b;
            }
            return a * b - b;
         }
      }
    `,
  }),
  trace({
    id: 'me-trace-new-array', title: 'Copies, References and a New Array', topic: 'methods', difficulty: 'Exam', tags: ['method tracing', 'pass by value', 'array reference'],
    solution: java`
      public class Main{
         public static void main(String [] args){
            int x = 5;
            int [] y = {5, 5};
            update(x, y);
            System.out.println(x+" "+y[0]+" "+y[1]);
            y = make(x);
            update(y[1], y);
            System.out.println(x+" "+y[0]+" "+y[1]);
         }
         public static void update(int p, int [] q){
            p = p * 3;
            q[0] = q[0] + p;
            q[1]--;
            q = new int[2];
            q[1] = 100;
         }
         public static int [] make(int n){
            int [] r = {n + 1, n - 1};
            return r;
         }
      }
    `,
  }),
  trace({
    id: 'rc-trace-halving', title: 'Halving Recursion — Before and After', topic: 'recursion', difficulty: 'Practice', tags: ['recursion tracing', 'unwinding'],
    solution: java`
      public class Main{
         public static void main(String [] args){
            show(9);
         }
         public static void show(int n){
            if (n <= 1){
               System.out.println("End");
               return;
            }
            System.out.println(n);
            show(n / 2);
            System.out.println(n % 4);
         }
      }
    `,
  }),
  trace({
    id: 'me-trace-digit-check', title: 'A Boolean Method in a while Loop', topic: 'methods', difficulty: 'Practice', tags: ['method tracing', 'boolean', 'digits'],
    solution: java`
      public class Main{
         public static void main(String [] args){
            int n = 12, count = 0;
            while (count < 4){
               n++;
               if (check(n)){
                  count++;
                  System.out.println(n + " " + count);
               }
            }
         }
         public static boolean check(int v){
            int sum = 0;
            while (v > 0){
               sum += v % 10;
               v /= 10;
            }
            return sum % 3 == 1;
         }
      }
    `,
  }),
  trace({
    id: 'me-trace-break-calc', title: 'continue, break and b--', topic: 'methods', difficulty: 'Exam', tags: ['method tracing', 'break', 'continue', 'postfix'],
    solution: java`
      public class Main{
         public static void main(String [] args){
            int a = 1, b = 10;
            for (int i = 0; i < 6; i++){
               if (i % 3 == 2){
                  continue;
               }
               a = calc(a, b--);
               if (a > 40){
                  break;
               }
               System.out.println(a + " " + b);
            }
            System.out.println(a + b);
         }
         public static int calc(int x, int y){
            int r = x + y % 4;
            return r * 2;
         }
      }
    `,
  }),
  trace({
    id: 'me-trace-swapped-names', title: 'Same Names, Different Variables', topic: 'methods', difficulty: 'Exam', tags: ['method tracing', 'parameters', 'scope'],
    solution: java`
      public class Main{
         public static void main(String [] args){
            int a = 3, b = 4;
            a = p(b, a);
            System.out.println(a + " " + b);
            b = q(a) + p(a, b);
            System.out.println(a + " " + b);
            System.out.println(q(p(1, 2)));
         }
         public static int p(int b, int a){
            a = a * 2;
            return b - a + q(a);
         }
         public static int q(int a){
            int b = a % 5;
            a = a + b;
            return a * b;
         }
      }
    `,
  }),
  trace({
    id: 'ar-trace-mirror-swap', title: 'Mirror Swaps Through a Method', topic: 'arrays', difficulty: 'Practice', tags: ['array tracing', 'method', 'swap'],
    solution: java`
      public class Main{
         public static void main(String [] args){
            int [] arr = {3, 8, 2, 9, 4, 6};
            int r = 0;
            for (int i = 0; i < 3; i++){
               r = r + shift(arr, i);
               System.out.println(arr[i] + " " + r);
            }
            System.out.println(arr[3] + arr[5]);
         }
         public static int shift(int [] a, int k){
            int last = a.length - 1 - k;
            if (a[k] > a[last]){
               int temp = a[k];
               a[k] = a[last];
               a[last] = temp;
               return 1;
            }
            return a[last] - a[k];
         }
      }
    `,
  }),
  trace({
    id: 'rc-trace-mock-a', title: 'Mock Final A — Recursion Tracing', topic: 'recursion', difficulty: 'Exam', tags: ['recursion tracing', 'mock final'],
    solution: java`
      public class mockTracing_A{
         public static void main(String [] args){
            int r = m1(5);
            System.out.println(r + m2(r));
         }
         public static int m1(int n){
            int c = n * 2;
            if (n > 1){
               c = c + m1(n - 1) * m2(n);
               System.out.println(c);
            }
            return c;
         }
         public static int m2(int a){
            int c = a % 3 + 1;
            return c - a;
         }
      }
    `,
  }),
  trace({
    id: 'me-trace-mock-b', title: 'Mock Final B — Array Method Tracing', topic: 'methods', difficulty: 'Exam', tags: ['method tracing', 'array parameter', 'mock final'],
    solution: java`
      public class mockTracing_B{
         public static void main(String [] args){
            int [] a = {2, 5, 3};
            int x = m1(a, 4);
            System.out.println(x + " " + a[0]);
            System.out.println(a[1] + a[2]);
         }
         public static int m1(int [] arr, int k){
            for (int i = 0; i < arr.length; i++){
               arr[i] = m2(arr[i], k--);
               System.out.println(arr[i]);
            }
            return k;
         }
         public static int m2(int p, int q){
            int r = p * q % 7;
            return r + q / 2;
         }
      }
    `,
  }),
  trace({
    id: 'rc-trace-mock-c', title: 'Mock Final C — Recursion Building a String', topic: 'recursion', difficulty: 'Exam', tags: ['recursion tracing', 'String', 'mock final'],
    solution: java`
      public class mockTracing_C{
         public static void main(String [] args){
            String s = m1("JAVA", 0);
            System.out.println(s.length() + m2(s.length()));
         }
         public static String m1(String w, int i){
            if (i >= w.length()){
               return "#";
            }
            String r = m1(w, i + 1) + w.charAt(i) + m2(i);
            System.out.println(r);
            return r;
         }
         public static int m2(int k){
            return k * 3 % 4;
         }
      }
    `,
  }),
  trace({
    id: 'me-trace-mock-d', title: 'Mock Final D — Loop and Method Tracing', topic: 'methods', difficulty: 'Exam', tags: ['method tracing', 'continue', 'mock final'],
    solution: java`
      public class mockTracing_D{
         public static void main(String [] args){
            int a = 31, b = 3;
            for (int i = 1; i <= 6; i++){
               if (m1(a, i)){
                  continue;
               }
               a = a - m2(b, i);
               b = b + i % 2;
               System.out.println(a + " " + b);
            }
            System.out.println(a * b % 10);
         }
         public static boolean m1(int x, int y){
            return (x + y) % 4 == 0;
         }
         public static int m2(int p, int q){
            if (p > q){
               return p - q;
            }
            return q % p + p;
         }
      }
    `,
  }),
];

// ============================================================ MIDTERM
export const extraDigitProblems: Problem[] = [
  {
    id: 'dg-product-code', title: 'Product Code Validator',
    topic: 'digits', kind: 'code', difficulty: 'Exam', marks: 10,
    statement: 'Read a positive integer that represents a product code and check it with its **weighted sum**.\n- Go **backward** over the digits. Multiply the last digit by 1, the second last by 3, the third last by 1, and so on — the multiplier keeps switching between 1 and 3. Add all the products.\n- The code is **valid** only if the weighted sum is divisible by 10.\n\nPrint `Weighted Sum = value`. If the code is valid, print `Valid Code`, then `Digits multiplied by 3:` and, on the next line, those digits from **left to right**. If it is invalid, print `Invalid Code`, then the **corrected code**, made by changing **only the last digit** so that the code becomes valid.',
    samples: [
      { input: '73513537', output: 'Weighted Sum = 70\nValid Code\nDigits multiplied by 3:\n7 5 3 3', note: 'The digits at positions 2, 4, 6 and 8 from the right (3, 3, 5, 7) were multiplied by 3. Left to right: 7 5 3 3.' },
      { input: '29071736', output: 'Weighted Sum = 47\nInvalid Code\nCorrected Code: 29071739', note: 'Without the last digit the sum is 41, so the last digit must be 9 to reach 50.' },
    ],
    tests: ['4006381', '12', '9', '5005', '640'],
    starter: SCANNER_STARTER,
    solution: java`
      import java.util.Scanner;

      public class Main {
          public static void main(String[] args) {
              Scanner sc = new Scanner(System.in);
              int code = sc.nextInt();
              int n = code, pos = 1, sum = 0;
              int last = code % 10;

              while (n > 0) {
                  int d = n % 10;
                  if (pos % 2 == 1) {
                      sum += d;
                  } else {
                      sum += d * 3;
                  }
                  n = n / 10;
                  pos++;
              }
              System.out.println("Weighted Sum = " + sum);

              if (sum % 10 == 0) {
                  System.out.println("Valid Code");
                  System.out.println("Digits multiplied by 3:");
                  int digits = pos - 1;
                  int div = 1;
                  for (int i = 1; i < digits; i++) {
                      div = div * 10;
                  }
                  int p = digits;
                  boolean first = true;
                  while (div > 0) {
                      int d = code / div % 10;
                      if (p % 2 == 0) {
                          if (!first) {
                              System.out.print(" ");
                          }
                          System.out.print(d);
                          first = false;
                      }
                      div = div / 10;
                      p--;
                  }
                  System.out.println();
              } else {
                  System.out.println("Invalid Code");
                  int rest = sum - last;
                  int newLast = (10 - rest % 10) % 10;
                  System.out.println("Corrected Code: " + (code - last + newLast));
              }
          }
      }
    `,
    hints: ['Peel digits with % 10 and / 10, and keep a position counter that starts at 1 for the last digit.', 'For the forward printing, find the largest power of 10 not above the number and divide by it, moving one place at a time.', 'For the correction, take the sum without the last digit and find the digit that brings it up to the next multiple of 10.'],
    plan: ['Walk the digits from the right with a position counter; odd positions count once, even positions three times.', 'Print the weighted sum and test it with % 10.', 'Valid: walk the digits again from the left and print those at even positions from the right.', 'Invalid: remove the last digit\'s share, compute the new last digit, and rebuild the code.'],
    tags: ['checksum', 'digits', 'while', 'forward traversal'],
  },
];

export const extraLoopProblems: Problem[] = [
  {
    id: 'lp-parking-lot', title: 'Parking Lot Charges',
    topic: 'loops', kind: 'code', difficulty: 'Exam', marks: 10,
    statement: 'A parking lot charges each vehicle by the number of hours it stayed. Keep reading hours (integers) one by one until the user enters **0**.\n- For every valid input, print `Vehicle k: charge Tk`.\n- If the input is **negative**, print `Invalid hours` and do not count it as a vehicle.\n- The **first 2 hours** cost 30 Tk per hour, and **every hour after that** costs 20 Tk per hour. No vehicle pays more than **250 Tk**.\n\nAfter 0, print the total number of vehicles, the total earning and the **highest charge** with its vehicle number (the first one if there is a tie). If no vehicle was entered, print `No vehicles today` instead.',
    samples: [
      { input: '3\n-2\n14\n1\n9\n0', output: 'Vehicle 1: 80 Tk\nInvalid hours\nVehicle 2: 250 Tk\nVehicle 3: 30 Tk\nVehicle 4: 200 Tk\nTotal vehicles: 4\nTotal earning: 560 Tk\nHighest charge: 250 Tk (Vehicle 2)', note: 'Vehicle 2 would pay 2*30 + 12*20 = 300 Tk, but the cap is 250 Tk.' },
      { input: '0', output: 'No vehicles today' },
    ],
    tests: ['-5\n0', '2\n2\n0', '20\n30\n0', '1\n-1\n2\n0'],
    starter: SCANNER_STARTER,
    solution: java`
      import java.util.Scanner;

      public class Main {
          public static void main(String[] args) {
              Scanner sc = new Scanner(System.in);
              int vehicles = 0, total = 0, highest = -1, highestVehicle = 0;
              int hours = sc.nextInt();

              while (hours != 0) {
                  if (hours < 0) {
                      System.out.println("Invalid hours");
                  } else {
                      vehicles++;
                      int charge;
                      if (hours <= 2) {
                          charge = hours * 30;
                      } else {
                          charge = 60 + (hours - 2) * 20;
                      }
                      if (charge > 250) {
                          charge = 250;
                      }
                      total += charge;
                      if (charge > highest) {
                          highest = charge;
                          highestVehicle = vehicles;
                      }
                      System.out.println("Vehicle " + vehicles + ": " + charge + " Tk");
                  }
                  hours = sc.nextInt();
              }

              if (vehicles == 0) {
                  System.out.println("No vehicles today");
              } else {
                  System.out.println("Total vehicles: " + vehicles);
                  System.out.println("Total earning: " + total + " Tk");
                  System.out.println("Highest charge: " + highest + " Tk (Vehicle " + highestVehicle + ")");
              }
          }
      }
    `,
    hints: ['Read the first value before the loop, and read the next value at the end of every iteration (a sentinel loop).', 'Only increase the vehicle counter for valid inputs. Use > (not >=) so the first vehicle keeps a tied highest charge.'],
    tags: ['sentinel loop', 'while', 'max'],
  },
];

export const extraNestedLoopProblems: Problem[] = [
  {
    id: 'nl-zigzag-hidden', title: 'Zigzag Triangle with Hidden Fives',
    topic: 'nested-loops', kind: 'code', difficulty: 'Exam', marks: 10,
    statement: 'Read an integer N and print a number triangle of N rows. Row 1 has 1 number, row 2 has 2 numbers, and so on. The numbers go up from 1 and continue from one row to the next.\n- **Odd-numbered rows** are printed **left to right**, and **even-numbered rows** are printed **right to left**.\n- Any number divisible by 5 is **hidden** and printed as `*`.\n- Numbers in a row are separated by single spaces.\n\nFinally, print `Sum of hidden numbers = value`. If N is not positive, print `Invalid input`.',
    samples: [
      { input: '4', output: '1\n3 2\n4 * 6\n* 9 8 7\nSum of hidden numbers = 15' },
      { input: '6', output: '1\n3 2\n4 * 6\n* 9 8 7\n11 12 13 14 *\n21 * 19 18 17 16\nSum of hidden numbers = 50', note: 'Row 6 holds 16 to 21 and is printed right to left. The hidden numbers are 5, 10, 15 and 20.' },
    ],
    tests: ['0', '1', '7', '-3'],
    starter: SCANNER_STARTER,
    solution: java`
      import java.util.Scanner;

      public class Main {
          public static void main(String[] args) {
              Scanner sc = new Scanner(System.in);
              int n = sc.nextInt();

              if (n <= 0) {
                  System.out.println("Invalid input");
              } else {
                  int start = 1, hidden = 0;
                  for (int row = 1; row <= n; row++) {
                      int end = start + row - 1;
                      for (int k = 0; k < row; k++) {
                          int v;
                          if (row % 2 == 1) {
                              v = start + k;
                          } else {
                              v = end - k;
                          }
                          if (k > 0) {
                              System.out.print(" ");
                          }
                          if (v % 5 == 0) {
                              System.out.print("*");
                              hidden += v;
                          } else {
                              System.out.print(v);
                          }
                      }
                      System.out.println();
                      start = end + 1;
                  }
                  System.out.println("Sum of hidden numbers = " + hidden);
              }
          }
      }
    `,
    hints: ['Keep the first number of the current row in a variable; the last number of row r is start + r - 1.', 'Odd rows go start, start + 1, ... and even rows go end, end - 1, ...', 'After each row, the next row starts at end + 1.'],
    tags: ['nested loop', 'pattern', 'zigzag'],
  },
];

export const extraFlowchartProblems: Problem[] = [
  {
    id: 'fc-electric-wallet', title: 'Electricity Bill and Wallet',
    topic: 'flowcharts', kind: 'flowchart', difficulty: 'Exam', marks: 8,
    statement: FLOW_STATEMENT,
    flowchart: [
      { kind: 'start', text: 'START' },
      { kind: 'process', text: 'units = 340\nlimit = 200\nlow_rate = 5.0\nhigh_rate = 8.5\nwallet = 2500.0\nbill = 0.0', code: ['int units', 'int limit', 'double low_rate', 'double high_rate', 'double wallet', 'double bill'] },
      {
        kind: 'decision', text: 'units <= limit?', code: ['if (units <= limit)'],
        yes: [{ kind: 'process', text: 'bill = units * low_rate', code: ['bill = units * low_rate'] }],
        no: [{ kind: 'process', text: 'bill = limit * low_rate + (units - limit) * high_rate', code: ['bill = limit * low_rate'] }],
      },
      {
        kind: 'decision', text: 'bill > 1500?', code: ['if (bill > 1500)'],
        yes: [
          { kind: 'process', text: 'bill = bill + bill * 0.05', code: ['bill = bill + bill * 0.05'] },
          { kind: 'io', text: 'PRINT "Surcharge added."', code: ['"Surcharge added."'] },
        ],
        no: [],
      },
      {
        kind: 'decision', text: 'bill <= wallet?', code: ['if (bill <= wallet)'],
        yes: [
          { kind: 'process', text: 'wallet = wallet - bill', code: ['wallet = wallet - bill'] },
          { kind: 'io', text: 'PRINT "Bill paid. Wallet:", wallet', code: ['"Bill paid. Wallet: "'] },
        ],
        no: [{ kind: 'io', text: 'PRINT "Not enough money. Need:", bill - wallet', code: ['"Not enough money. Need: "'] }],
      },
      { kind: 'end', text: 'END' },
    ],
    starter: PLAIN_STARTER,
    solution: java`
      public class Main {
          public static void main(String[] args) {
              int units = 340;
              int limit = 200;
              double low_rate = 5.0;
              double high_rate = 8.5;
              double wallet = 2500.0;
              double bill = 0.0;

              if (units <= limit) {
                  bill = units * low_rate;
              } else {
                  bill = limit * low_rate + (units - limit) * high_rate;
              }
              if (bill > 1500) {
                  bill = bill + bill * 0.05;
                  System.out.println("Surcharge added.");
              }
              if (bill <= wallet) {
                  wallet = wallet - bill;
                  System.out.println("Bill paid. Wallet: " + wallet);
              } else {
                  System.out.println("Not enough money. Need: " + (bill - wallet));
              }
          }
      }
    `,
    hints: FLOW_HINTS,
    tags: ['flowchart', 'if/else', 'double'],
  },
  {
    id: 'fc-savings-bonus', title: 'Savings Goal with a Quarterly Bonus',
    topic: 'flowcharts', kind: 'flowchart', difficulty: 'Exam', marks: 8,
    statement: FLOW_STATEMENT + ' The arrow that goes back up to the first diamond is a loop.',
    flowchart: [
      { kind: 'start', text: 'START' },
      { kind: 'process', text: 'target = 30000\ndeposit = 4000\nbalance = 0.0\nmonth = 0', code: ['int target', 'int deposit', 'double balance', 'int month'] },
      {
        kind: 'loop', text: 'balance < target?', code: ['while (balance < target)'],
        body: [
          { kind: 'process', text: 'month = month + 1\nbalance = balance + deposit', code: ['month = month + 1', 'balance = balance + deposit'] },
          {
            kind: 'decision', text: 'month % 3 == 0?', code: ['if (month % 3 == 0)'],
            yes: [{ kind: 'process', text: 'balance = balance + balance * 0.02', code: ['balance = balance + balance * 0.02'] }],
            no: [],
          },
        ],
      },
      { kind: 'io', text: 'PRINT "Goal reached in", month, "months"', code: ['"Goal reached in "'] },
      {
        kind: 'decision', text: 'month <= 6?', code: ['if (month <= 6)'],
        yes: [{ kind: 'io', text: 'PRINT "Fast saver!"', code: ['"Fast saver!"'] }],
        no: [{ kind: 'io', text: 'PRINT "Slow but steady."', code: ['"Slow but steady."'] }],
      },
      { kind: 'end', text: 'END' },
    ],
    starter: PLAIN_STARTER,
    solution: java`
      public class Main {
          public static void main(String[] args) {
              int target = 30000;
              int deposit = 4000;
              double balance = 0.0;
              int month = 0;

              while (balance < target) {
                  month = month + 1;
                  balance = balance + deposit;
                  if (month % 3 == 0) {
                      balance = balance + balance * 0.02;
                  }
              }
              System.out.println("Goal reached in " + month + " months");
              if (month <= 6) {
                  System.out.println("Fast saver!");
              } else {
                  System.out.println("Slow but steady.");
              }
          }
      }
    `,
    hints: FLOW_HINTS,
    tags: ['flowchart', 'while', 'double'],
  },
  {
    id: 'fc-ride-booking', title: 'Ride Booking Fare',
    topic: 'flowcharts', kind: 'flowchart', difficulty: 'Exam', marks: 8,
    statement: FLOW_STATEMENT + ' Notice that the microbus branch prints its message and goes straight to END.',
    flowchart: [
      { kind: 'start', text: 'START' },
      { kind: 'process', text: 'distance = 18.0\npassengers = 3\nis_peak = true\nfare = 0.0', code: ['double distance', 'int passengers', 'boolean is_peak', 'double fare'] },
      {
        kind: 'decision', text: 'passengers == 1?', code: ['if (passengers == 1)'],
        yes: [
          { kind: 'process', text: 'fare = 40 + distance * 15', code: ['fare = 40 + distance * 15'] },
          { kind: 'io', text: 'PRINT "Bike booked."', code: ['"Bike booked."'] },
          { kind: 'decision', text: 'is_peak == true && distance > 10?', code: ['if (is_peak == true && distance > 10)#1'], yes: [{ kind: 'process', text: 'fare = fare * 1.25', code: ['fare = fare * 1.25#1'] }], no: [] },
          { kind: 'io', text: 'PRINT "Total fare:", fare', code: ['"Total fare: "#1'] },
        ],
        no: [
          {
            kind: 'decision', text: 'passengers <= 4?', code: ['if (passengers <= 4)'],
            yes: [
              { kind: 'process', text: 'fare = 80 + distance * 30', code: ['fare = 80 + distance * 30'] },
              { kind: 'io', text: 'PRINT "Car booked."', code: ['"Car booked."'] },
              { kind: 'decision', text: 'is_peak == true && distance > 10?', code: ['if (is_peak == true && distance > 10)#2'], yes: [{ kind: 'process', text: 'fare = fare * 1.25', code: ['fare = fare * 1.25#2'] }], no: [] },
              { kind: 'io', text: 'PRINT "Total fare:", fare', code: ['"Total fare: "#2'] },
            ],
            no: [{ kind: 'io', text: 'PRINT "Please book a microbus."', code: ['"Please book a microbus."'] }],
          },
        ],
      },
      { kind: 'end', text: 'END' },
    ],
    starter: PLAIN_STARTER,
    solution: java`
      public class Main {
          public static void main(String[] args) {
              double distance = 18.0;
              int passengers = 3;
              boolean is_peak = true;
              double fare = 0.0;

              if (passengers == 1) {
                  fare = 40 + distance * 15;
                  System.out.println("Bike booked.");
                  if (is_peak == true && distance > 10) {
                      fare = fare * 1.25;
                  }
                  System.out.println("Total fare: " + fare);
              } else {
                  if (passengers <= 4) {
                      fare = 80 + distance * 30;
                      System.out.println("Car booked.");
                      if (is_peak == true && distance > 10) {
                          fare = fare * 1.25;
                      }
                      System.out.println("Total fare: " + fare);
                  } else {
                      System.out.println("Please book a microbus.");
                  }
              }
          }
      }
    `,
    hints: FLOW_HINTS,
    tags: ['flowchart', 'nested if', 'boolean', 'double'],
  },
];

function midTrace(id: string, title: string, solution: string): Problem {
  return {
    id, title, topic: 'tracing', kind: 'trace-output', difficulty: 'Exam', marks: 7,
    statement: 'Write the exact output of the program. Keep a table of every variable as you go — the operators ++, --, % and integer division decide everything here.', strict: true,
    samples: [{ input: '' }], solution,
    hints: ['Write a row for every pass of the loop with the value of each variable at the start of the pass.', 'Postfix (x++) uses the old value and then changes it; prefix (++x) changes it first. Integer division drops the decimal part.', 'Check the loop condition again after every pass — and remember break and continue.'],
    tags: ['output tracing', 'operators', 'loop'],
  };
}

export const extraTracingProblems: Problem[] = [
  midTrace('tr-practice-a', 'Midterm Trace — for Loop with continue', java`
    public class MidA{
       public static void main(String [] args){
          int a = 5, b = 2, total = 1;
          int x = 0;
          for(int p = 1; p <= 10; p += 2){
             x = a++ % 3 + --b * p;
             if(x % 2 == 0){
                total += x / 2 - b;
                System.out.println(total + " " + x);
             }
             else if(x > 3){
                total -= ++b + p % 4;
                System.out.println(total--);
             }
             else{
                b += 3;
                continue;
             }
             System.out.println(a + b);
          }
       }
    }
  `),
  midTrace('tr-practice-b', 'Midterm Trace — while Loop with an Inner for and break', java`
    public class MidB{
       public static void main(String [] args){
          int m = 1, n = 9, res = 3;
          while(m <= 5){
             int k = m;
             for(int r = n; r > 0; r -= 3){
                res = res * 2 - r % (k + 1);
                if(res > 20){
                   res = res / 3 + m--;
                   System.out.println("A " + res);
                   break;
                }
                k++;
             }
             n--;
             System.out.println(res + m * --n);
             m += 2;
          }
          System.out.println(m + n + res);
       }
    }
  `),
  midTrace('tr-practice-c', 'Midterm Trace — do-while with double Values', java`
    public class MidC{
       public static void main(String [] args){
          int u = 14, v = 4, count = 0;
          double avg = 0;
          do{
             count++;
             if(u % v == 0 || count == 3){
                avg = (u + v) / 2;
                v += u-- / 4;
                System.out.println(avg + " " + v);
             }
             else if(u > v * 2){
                avg = (double)(u - v) / 4;
                u -= v++ + count;
                System.out.println((int)(avg * 3) + u);
             }
             else{
                u = u * 2 - --v * 2;
                System.out.println(u + v % 3 + "|" + count);
             }
          }while(u > 5 && count < 6);
          System.out.println(u + v + count / 2.0);
       }
    }
  `),
];
