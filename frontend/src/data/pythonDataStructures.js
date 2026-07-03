export const pythonDataStructuresModule = {
  id: 'python-data-structures',
  title: 'Python Data Structures',
  icon: '📦',
  subModules: [
    // ──────────────────────────────────────────────────────────
    // SUBMODULE 1: LISTS (10 Challenges)
    // ──────────────────────────────────────────────────────────
    {
      id: 'ds-lists',
      title: 'Lists',
      questions: [
        {
          id: 'ds-list-append',
          title: 'Append Element',
          desc: 'Write a function that takes a list and a value, appends the value to the end of the list, and returns the modified list.',
          inputExample: 'l = [1, 2, 3], x = 4',
          outputExample: '[1, 2, 3, 4]',
          constraints: ['List size can be up to 1000.'],
          templates: {
            python: `def append_el(l, x):\n    l.append(x)\n    return l\n`,
            javascript: `function appendEl(l, x) {\n    l.push(x);\n    return l;\n}\n`,
            java: `public static java.util.List<Object> appendEl(java.util.List<Object> l, Object x) {\n    l.add(x);\n    return l;\n}\n`
          },
          verifyKeyword: (code) => code.includes('append') || code.includes('push') || code.includes('add')
        },
        {
          id: 'ds-list-len',
          title: 'List Length',
          desc: 'Write a function that returns the total count of elements inside a list.',
          inputExample: 'l = ["apple", "banana", "cherry"]',
          outputExample: '3',
          constraints: ['Empty list returns 0.'],
          templates: {
            python: `def get_len(l):\n    return len(l)\n`,
            javascript: `function getLen(l) {\n    return l.length;\n}\n`,
            java: `public static int getLen(java.util.List<Object> l) {\n    return l.size();\n}\n`
          },
          verifyKeyword: (code) => code.includes('len') || code.includes('length') || code.includes('size')
        },
        {
          id: 'ds-list-sum',
          title: 'List Sum',
          desc: 'Write a function that calculates and returns the sum of all elements in an integer list.',
          inputExample: 'l = [10, 20, 30]',
          outputExample: '60',
          constraints: ['Sum of an empty list is 0.'],
          templates: {
            python: `def sum_list(l):\n    return sum(l)\n`,
            javascript: `function sumList(l) {\n    return l.reduce((a, b) => a + b, 0);\n}\n`,
            java: `public static int sumList(int[] l) {\n    int sum = 0;\n    for(int x : l) sum += x;\n    return sum;\n}\n`
          },
          verifyKeyword: (code) => code.includes('sum') || code.includes('reduce') || code.includes('for')
        },
        {
          id: 'ds-list-rev',
          title: 'Reverse List',
          desc: 'Write a function that takes a list and returns a new list containing the elements in reverse order.',
          inputExample: 'l = [1, 2, 3]',
          outputExample: '[3, 2, 1]',
          constraints: ['Do not modify the original list if possible.'],
          templates: {
            python: `def rev_list(l):\n    return l[::-1]\n`,
            javascript: `function revList(l) {\n    return [...l].reverse();\n}\n`,
            java: `public static int[] revList(int[] l) {\n    int[] r = new int[l.length];\n    for(int i = 0; i < l.length; i++) r[i] = l[l.length - 1 - i];\n    return r;\n}\n`
          },
          verifyKeyword: (code) => code.includes('[::-1]') || code.includes('reverse') || code.includes('length')
        },
        {
          id: 'ds-list-slice',
          title: 'List Slicing',
          desc: 'Write a function that slices and returns the first n elements from a list.',
          inputExample: 'l = [1, 2, 3, 4, 5], n = 3',
          outputExample: '[1, 2, 3]',
          constraints: ['0 <= n <= length of list.'],
          templates: {
            python: `def slice_list(l, n):\n    return l[:n]\n`,
            javascript: `function sliceList(l, n) {\n    return l.slice(0, n);\n}\n`,
            java: `public static int[] sliceList(int[] l, int n) {\n    return java.util.Arrays.copyOfRange(l, 0, n);\n}\n`
          },
          verifyKeyword: (code) => code.includes(':n') || code.includes('slice') || code.includes('copyOfRange')
        },
        {
          id: 'ds-list-unique',
          title: 'Unique Elements',
          desc: 'Write a function that removes duplicate values from a list while keeping the original order of elements.',
          inputExample: 'l = [1, 2, 2, 3, 1, 4]',
          outputExample: '[1, 2, 3, 4]',
          constraints: ['Preserve order.'],
          templates: {
            python: `def unique_elements(l):\n    return list(dict.fromkeys(l))\n`,
            javascript: `function uniqueElements(l) {\n    return [...new Set(l)];\n}\n`,
            java: `public static java.util.List<Integer> uniqueElements(java.util.List<Integer> l) {\n    return new java.util.ArrayList<>(new java.util.LinkedHashSet<>(l));\n}\n`
          },
          verifyKeyword: (code) => code.includes('Set') || code.includes('fromkeys') || code.includes('HashSet')
        },
        {
          id: 'ds-list-find',
          title: 'Find Index',
          desc: 'Write a function that returns the first index of element x inside list l. Return -1 if x is not in the list.',
          inputExample: 'l = [10, 20, 30, 40], x = 30',
          outputExample: '2',
          constraints: ['List contains unique elements.'],
          templates: {
            python: `def find_idx(l, x):\n    return l.index(x) if x in l else -1\n`,
            javascript: `function findIdx(l, x) {\n    return l.indexOf(x);\n}\n`,
            java: `public static int findIdx(java.util.List<Object> l, Object x) {\n    return l.indexOf(x);\n}\n`
          },
          verifyKeyword: (code) => code.includes('index') || code.includes('indexOf')
        },
        {
          id: 'ds-list-minmax',
          title: 'Min and Max',
          desc: 'Write a function that takes a list of integers and returns a list containing the minimum and maximum element: [min, max].',
          inputExample: 'l = [5, 2, 9, 1, 7]',
          outputExample: '[1, 9]',
          constraints: ['Return empty list if input is empty.'],
          templates: {
            python: `def min_max(l):\n    return [min(l), max(l)] if l else []\n`,
            javascript: `function minMax(l) {\n    return l.length ? [Math.min(...l), Math.max(...l)] : [];\n}\n`,
            java: `public static int[] minMax(int[] l) {\n    if(l.length == 0) return new int[]{};\n    int min = l[0], max = l[0];\n    for(int x : l) {\n        if(x < min) min = x;\n        if(x > max) max = x;\n    }\n    return new int[]{min, max};\n}\n`
          },
          verifyKeyword: (code) => code.includes('min') || code.includes('Math.min') || code.includes('max')
        },
        {
          id: 'ds-list-filtereven',
          title: 'Filter Even Numbers',
          desc: 'Write a function that filters an integer list and returns only the even numbers.',
          inputExample: 'l = [1, 2, 3, 4, 5, 6]',
          outputExample: '[2, 4, 6]',
          constraints: ['Maintain original relative ordering.'],
          templates: {
            python: `def filter_even(l):\n    return [x for x in l if x % 2 == 0]\n`,
            javascript: `function filterEven(l) {\n    return l.filter(x => x % 2 === 0);\n}\n`,
            java: `public static int[] filterEven(int[] l) {\n    return java.util.Arrays.stream(l).filter(x -> x % 2 == 0).toArray();\n}\n`
          },
          verifyKeyword: (code) => code.includes('%') || code.includes('filter')
        },
        {
          id: 'ds-list-mergesort',
          title: 'Merge and Sort',
          desc: 'Write a function that merges two list variables and returns them as a single sorted list.',
          inputExample: 'l1 = [3, 1], l2 = [4, 2]',
          outputExample: '[1, 2, 3, 4]',
          constraints: ['Ascending order.'],
          templates: {
            python: `def merge_sort(l1, l2):\n    return sorted(l1 + l2)\n`,
            javascript: `function mergeSort(l1, l2) {\n    return [...l1, ...l2].sort((a, b) => a - b);\n}\n`,
            java: `public static int[] mergeSort(int[] l1, int[] l2) {\n    int[] res = new int[l1.length + l2.length];\n    System.arraycopy(l1, 0, res, 0, l1.length);\n    System.arraycopy(l2, 0, res, l1.length, l2.length);\n    java.util.Arrays.sort(res);\n    return res;\n}\n`
          },
          verifyKeyword: (code) => code.includes('sorted') || code.includes('sort')
        }
      ]
    },
    // ──────────────────────────────────────────────────────────
    // SUBMODULE 2: TUPLES (10 Challenges)
    // ──────────────────────────────────────────────────────────
    {
      id: 'ds-tuples',
      title: 'Tuples',
      questions: [
        {
          id: 'ds-tuple-create',
          title: 'Create Tuple',
          desc: 'Write a function that takes two coordinates x and y, and returns them as a tuple (or array coordinate).',
          inputExample: 'x = 10, y = 20',
          outputExample: '[10, 20]',
          constraints: ['Tuple variables are immutable in Python.'],
          templates: {
            python: `def create_tup(x, y):\n    return (x, y)\n`,
            javascript: `function createTup(x, y) {\n    return [x, y];\n}\n`,
            java: `public static int[] createTup(int x, int y) {\n    return new int[]{x, y};\n}\n`
          },
          verifyKeyword: (code) => code.includes('return')
        },
        {
          id: 'ds-tuple-access',
          title: 'Element Access',
          desc: 'Write a function that accesses and returns the element at index n inside tuple t.',
          inputExample: 't = (10, 20, 30, 40), n = 2',
          outputExample: '30',
          constraints: ['0 <= n < length.'],
          templates: {
            python: `def get_el(t, n):\n    return t[n]\n`,
            javascript: `function getEl(t, n) {\n    return t[n];\n}\n`,
            java: `public static int getEl(int[] t, int n) {\n    return t[n];\n}\n`
          },
          verifyKeyword: (code) => code.includes('[') && code.includes(']')
        },
        {
          id: 'ds-tuple-concat',
          title: 'Tuple Concatenation',
          desc: 'Write a function that concatenates two tuples t1 and t2 and returns the combined tuple.',
          inputExample: 't1 = (1, 2), t2 = (3, 4)',
          outputExample: '[1, 2, 3, 4]',
          constraints: ['Combine preserving parameter sequence.'],
          templates: {
            python: `def concat_tup(t1, t2):\n    return t1 + t2\n`,
            javascript: `function concatTup(t1, t2) {\n    return [...t1, ...t2];\n}\n`,
            java: `public static int[] concatTup(int[] t1, int[] t2) {\n    int[] r = new int[t1.length + t2.length];\n    System.arraycopy(t1, 0, r, 0, t1.length);\n    System.arraycopy(t2, 0, r, t1.length, t2.length);\n    return r;\n}\n`
          },
          verifyKeyword: (code) => code.includes('+') || code.includes('concat') || code.includes('spread')
        },
        {
          id: 'ds-tuple-tolist',
          title: 'Tuple to List',
          desc: 'Write a function that converts a tuple t into a standard list structure.',
          inputExample: 't = (1, 2, 3)',
          outputExample: '[1, 2, 3]',
          constraints: ['Elements remain in the same order.'],
          templates: {
            python: `def tup_to_list(t):\n    return list(t)\n`,
            javascript: `function tupToList(t) {\n    return t;\n}\n`,
            java: `public static java.util.List<Integer> tupToList(int[] t) {\n    java.util.List<Integer> l = new java.util.ArrayList<>();\n    for(int x : t) l.add(x);\n    return l;\n}\n`
          },
          verifyKeyword: (code) => code.includes('list') || code.includes('return')
        },
        {
          id: 'ds-tuple-contains',
          title: 'Check Membership',
          desc: 'Write a function that checks if element x exists inside tuple t, returning true or false.',
          inputExample: 't = (1, 2, 3), x = 2',
          outputExample: 'true',
          constraints: ['Return boolean.'],
          templates: {
            python: `def tup_contains(t, x):\n    return x in t\n`,
            javascript: `function tupContains(t, x) {\n    return t.includes(x);\n}\n`,
            java: `public static boolean tupContains(int[] t, int x) {\n    for(int v : t) if(v == x) return true;\n    return false;\n}\n`
          },
          verifyKeyword: (code) => code.includes('in') || code.includes('includes') || code.includes('for')
        },
        {
          id: 'ds-tuple-count',
          title: 'Count Value',
          desc: 'Write a function that counts how many times value x appears inside tuple t.',
          inputExample: 't = (1, 2, 2, 3, 2), x = 2',
          outputExample: '3',
          constraints: ['0 <= occurrences <= tuple length.'],
          templates: {
            python: `def tup_count(t, x):\n    return t.count(x)\n`,
            javascript: `function tupCount(t, x) {\n    return t.filter(v => v === x).length;\n}\n`,
            java: `public static int tupCount(int[] t, int x) {\n    int count = 0;\n    for(int v : t) if(v == x) count++;\n    return count;\n}\n`
          },
          verifyKeyword: (code) => code.includes('count') || code.includes('filter') || code.includes('for')
        },
        {
          id: 'ds-tuple-unpack',
          title: 'Tuple Unpacking',
          desc: 'Write a function that unpacks a 3-element tuple (x, y, z) and returns their sum.',
          inputExample: 't = (5, 10, 15)',
          outputExample: '30',
          constraints: ['Tuple size is exactly 3.'],
          templates: {
            python: `def unpack_tup(t):\n    x, y, z = t\n    return x + y + z\n`,
            javascript: `function unpackTup(t) {\n    const [x, y, z] = t;\n    return x + y + z;\n}\n`,
            java: `public static int unpackTup(int[] t) {\n    return t[0] + t[1] + t[2];\n}\n`
          },
          verifyKeyword: (code) => code.includes('=') || code.includes('+')
        },
        {
          id: 'ds-tuple-index',
          title: 'Find Element Position',
          desc: 'Write a function that returns the index of the first occurrence of x inside tuple t, or -1 if not found.',
          inputExample: 't = (10, 20, 30), x = 20',
          outputExample: '1',
          constraints: ['Return index position.'],
          templates: {
            python: `def tup_index(t, x):\n    return t.index(x) if x in t else -1\n`,
            javascript: `function tupIndex(t, x) {\n    return t.indexOf(x);\n}\n`,
            java: `public static int tupIndex(int[] t, int x) {\n    for(int i = 0; i < t.length; i++) if(t[i] == x) return i;\n    return -1;\n}\n`
          },
          verifyKeyword: (code) => code.includes('index') || code.includes('indexOf') || code.includes('for')
        },
        {
          id: 'ds-tuple-nested',
          title: 'Nested Tuple Access',
          desc: 'Write a function that returns the first element of the second tuple inside nested tuple t.',
          inputExample: 't = ((1, 2), (3, 4))',
          outputExample: '3',
          constraints: ['Double index references.'],
          templates: {
            python: `def get_nested(t):\n    return t[1][0]\n`,
            javascript: `function getNested(t) {\n    return t[1][0];\n}\n`,
            java: `public static int getNested(int[][] t) {\n    return t[1][0];\n}\n`
          },
          verifyKeyword: (code) => code.includes('1') && code.includes('0')
        },
        {
          id: 'ds-tuple-minmax',
          title: 'Tuple Range',
          desc: 'Write a function that calculates the minimum and maximum of a tuple and returns them as a tuple [min, max].',
          inputExample: 't = (4, 1, 9, 3)',
          outputExample: '[1, 9]',
          constraints: ['All items are numeric.'],
          templates: {
            python: `def tup_min_max(t):\n    return min(t), max(t)\n`,
            javascript: `function tupMinMax(t) {\n    return [Math.min(...t), Math.max(...t)];\n}\n`,
            java: `public static int[] tupMinMax(int[] t) {\n    int min = t[0], max = t[0];\n    for(int x : t) {\n        if(x < min) min = x;\n        if(x > max) max = x;\n    }\n    return new int[]{min, max};\n}\n`
          },
          verifyKeyword: (code) => code.includes('min') || code.includes('Math.min')
        }
      ]
    },
    // ──────────────────────────────────────────────────────────
    // SUBMODULE 3: DICTIONARIES (10 Challenges)
    // ──────────────────────────────────────────────────────────
    {
      id: 'ds-dictionaries',
      title: 'Dictionaries',
      questions: [
        {
          id: 'ds-dict-map',
          title: 'Map Keys and Values',
          desc: 'Write a function that takes a list of keys and a list of values, and returns a dictionary combining them.',
          inputExample: 'keys = ["a", "b"], values = [1, 2]',
          outputExample: '{"a": 1, "b": 2}',
          constraints: ['Lists are of equal length.'],
          templates: {
            python: `def map_keys_values(keys, values):\n    return dict(zip(keys, values))\n`,
            javascript: `function mapKeysValues(keys, values) {\n    const obj = {};\n    keys.forEach((k, i) => obj[k] = values[i]);\n    return obj;\n}\n`,
            java: `public static java.util.Map<String, Object> mapKeysValues(String[] keys, Object[] values) {\n    java.util.Map<String, Object> map = new java.util.HashMap<>();\n    for(int i = 0; i < keys.length; i++) map.put(keys[i], values[i]);\n    return map;\n}\n`
          },
          verifyKeyword: (code) => code.includes('zip') || code.includes('forEach') || code.includes('put')
        },
        {
          id: 'ds-dict-getdefault',
          title: 'Get Value with Default',
          desc: 'Write a function that gets the value for key k in dictionary d. If key is missing, return default_val.',
          inputExample: 'd = {"a": 1}, k = "b", default_val = 0',
          outputExample: '0',
          constraints: ['Do not throw error.'],
          templates: {
            python: `def get_val_default(d, k, default_val):\n    return d.get(k, default_val)\n`,
            javascript: `function getValDefault(d, k, default_val) {\n    return d[k] !== undefined ? d[k] : default_val;\n}\n`,
            java: `public static Object getValDefault(java.util.Map<String, Object> d, String k, Object default_val) {\n    return d.getOrDefault(k, default_val);\n}\n`
          },
          verifyKeyword: (code) => code.includes('get') || code.includes('?') || code.includes('getOrDefault')
        },
        {
          id: 'ds-dict-update',
          title: 'Update Entry',
          desc: 'Write a function that updates the value of key k inside dictionary d with value v. Return dictionary.',
          inputExample: 'd = {"a": 1}, k = "a", v = 2',
          outputExample: '{"a": 2}',
          constraints: ['Key may or may not exist.'],
          templates: {
            python: `def update_entry(d, k, v):\n    d[k] = v\n    return d\n`,
            javascript: `function updateEntry(d, k, v) {\n    d[k] = v;\n    return d;\n}\n`,
            java: `public static java.util.Map<String, Object> updateEntry(java.util.Map<String, Object> d, String k, Object v) {\n    d.put(k, v);\n    return d;\n}\n`
          },
          verifyKeyword: (code) => code.includes('=') || code.includes('put')
        },
        {
          id: 'ds-dict-delete',
          title: 'Delete Key',
          desc: 'Write a function that deletes key k from dictionary d and returns the dictionary.',
          inputExample: 'd = {"a": 1, "b": 2}, k = "a"',
          outputExample: '{"b": 2}',
          constraints: ['Key exists in dictionary.'],
          templates: {
            python: `def delete_key(d, k):\n    if k in d: del d[k]\n    return d\n`,
            javascript: `function deleteKey(d, k) {\n    delete d[k];\n    return d;\n}\n`,
            java: `public static java.util.Map<String, Object> deleteKey(java.util.Map<String, Object> d, String k) {\n    d.remove(k);\n    return d;\n}\n`
          },
          verifyKeyword: (code) => code.includes('del') || code.includes('delete') || code.includes('remove')
        },
        {
          id: 'ds-dict-has',
          title: 'Check Key Presence',
          desc: 'Write a function that checks if key k exists inside dictionary d, returning true or false.',
          inputExample: 'd = {"a": 1}, k = "a"',
          outputExample: 'true',
          constraints: ['Boolean result.'],
          templates: {
            python: `def check_key(d, k):\n    return k in d\n`,
            javascript: `function checkKey(d, k) {\n    return k in d;\n}\n`,
            java: `public static boolean checkKey(java.util.Map<String, Object> d, String k) {\n    return d.containsKey(k);\n}\n`
          },
          verifyKeyword: (code) => code.includes('in') || code.includes('hasOwnProperty') || code.includes('containsKey')
        },
        {
          id: 'ds-dict-keys',
          title: 'Get All Keys',
          desc: 'Write a function that returns a list/array of all keys present in dictionary d.',
          inputExample: 'd = {"a": 1, "b": 2}',
          outputExample: '["a", "b"]',
          constraints: ['Return list.'],
          templates: {
            python: `def get_keys(d):\n    return list(d.keys())\n`,
            javascript: `function getKeys(d) {\n    return Object.keys(d);\n}\n`,
            java: `public static java.util.List<String> getKeys(java.util.Map<String, Object> d) {\n    return new java.util.ArrayList<>(d.keySet());\n}\n`
          },
          verifyKeyword: (code) => code.includes('keys') || code.includes('keySet')
        },
        {
          id: 'ds-dict-values',
          title: 'Get All Values',
          desc: 'Write a function that returns a list/array of all values present in dictionary d.',
          inputExample: 'd = {"a": 1, "b": 2}',
          outputExample: '[1, 2]',
          constraints: ['Return list.'],
          templates: {
            python: `def get_values(d):\n    return list(d.values())\n`,
            javascript: `function getValues(d) {\n    return Object.values(d);\n}\n`,
            java: `public static java.util.List<Object> getValues(java.util.Map<String, Object> d) {\n    return new java.util.ArrayList<>(d.values());\n}\n`
          },
          verifyKeyword: (code) => code.includes('values')
        },
        {
          id: 'ds-dict-merge',
          title: 'Merge Dictionaries',
          desc: 'Write a function that merges two dictionaries d1 and d2, overwrite keys from d2 if overlap, and returns it.',
          inputExample: 'd1 = {"a": 1}, d2 = {"b": 2, "a": 3}',
          outputExample: '{"a": 3, "b": 2}',
          constraints: ['Return merged dictionary.'],
          templates: {
            python: `def merge_dicts(d1, d2):\n    res = d1.copy()\n    res.update(d2)\n    return res\n`,
            javascript: `function mergeDicts(d1, d2) {\n    return { ...d1, ...d2 };\n}\n`,
            java: `public static java.util.Map<String, Object> mergeDicts(java.util.Map<String, Object> d1, java.util.Map<String, Object> d2) {\n    java.util.Map<String, Object> res = new java.util.HashMap<>(d1);\n    res.putAll(d2);\n    return res;\n}\n`
          },
          verifyKeyword: (code) => code.includes('update') || code.includes('spread') || code.includes('putAll') || code.includes('copy')
        },
        {
          id: 'ds-dict-filter',
          title: 'Filter by Value',
          desc: 'Write a function that filters dictionary d and returns only items where values are greater than threshold t.',
          inputExample: 'd = {"a": 10, "b": 20, "c": 5}, t = 8',
          outputExample: '{"a": 10, "b": 20}',
          constraints: ['Filter logic.'],
          templates: {
            python: `def filter_dict(d, t):\n    return {k: v for k, v in d.items() if v > t}\n`,
            javascript: `function filterDict(d, t) {\n    const res = {};\n    Object.keys(d).forEach(k => {\n        if (d[k] > t) res[k] = d[k];\n    });\n    return res;\n}\n`,
            java: `public static java.util.Map<String, Integer> filterDict(java.util.Map<String, Integer> d, int t) {\n    java.util.Map<String, Integer> res = new java.util.HashMap<>();\n    for(java.util.Map.Entry<String, Integer> e : d.entrySet()) {\n        if(e.getValue() > t) res.put(e.getKey(), e.getValue());\n    }\n    return res;\n}\n`
          },
          verifyKeyword: (code) => code.includes('items') || code.includes('keys') || code.includes('entrySet')
        },
        {
          id: 'ds-dict-freq',
          title: 'Character Frequency',
          desc: 'Write a function that builds and returns a frequency dictionary map of characters in a string.',
          inputExample: 's = "abcac"',
          outputExample: '{"a": 2, "b": 1, "c": 2}',
          constraints: ['String length can be up to 10^5.'],
          templates: {
            python: `def char_frequency(s):\n    freq = {}\n    for c in s:\n        freq[c] = freq.get(c, 0) + 1\n    return freq\n`,
            javascript: `function charFrequency(s) {\n    const freq = {};\n    for (let c of s) {\n        freq[c] = (freq[c] || 0) + 1;\n    }\n    return freq;\n}\n`,
            java: `public static java.util.Map<Character, Integer> charFrequency(String s) {\n    java.util.Map<Character, Integer> freq = new java.util.HashMap<>();\n    for(char c : s.toCharArray()) {\n        freq.put(c, freq.getOrDefault(c, 0) + 1);\n    }\n    return freq;\n}\n`
          },
          verifyKeyword: (code) => code.includes('freq') || code.includes('for')
        }
      ]
    },
    // ──────────────────────────────────────────────────────────
    // SUBMODULE 4: SETS (10 Challenges)
    // ──────────────────────────────────────────────────────────
    {
      id: 'ds-sets',
      title: 'Sets',
      questions: [
        {
          id: 'ds-set-add',
          title: 'Add Element',
          desc: 'Write a function that adds value x to set s and returns the modified set.',
          inputExample: 's = {1, 2}, x = 3',
          outputExample: '[1, 2, 3]',
          constraints: ['Set variables contain unique values.'],
          templates: {
            python: `def add_to_set(s, x):\n    s.add(x)\n    return s\n`,
            javascript: `function addToSet(s, x) {\n    s.add(x);\n    return s;\n}\n`,
            java: `public static java.util.Set<Object> addToSet(java.util.Set<Object> s, Object x) {\n    s.add(x);\n    return s;\n}\n`
          },
          verifyKeyword: (code) => code.includes('add')
        },
        {
          id: 'ds-set-remove',
          title: 'Discard Element',
          desc: 'Write a function that discards value x from set s and returns the modified set.',
          inputExample: 's = {1, 2, 3}, x = 2',
          outputExample: '[1, 3]',
          constraints: ['Key may or may not exist.'],
          templates: {
            python: `def discard_el(s, x):\n    s.discard(x)\n    return s\n`,
            javascript: `function discardEl(s, x) {\n    s.delete(x);\n    return s;\n}\n`,
            java: `public static java.util.Set<Object> discardEl(java.util.Set<Object> s, Object x) {\n    s.remove(x);\n    return s;\n}\n`
          },
          verifyKeyword: (code) => code.includes('discard') || code.includes('delete') || code.includes('remove')
        },
        {
          id: 'ds-set-intersect',
          title: 'Intersection',
          desc: 'Write a function that calculates and returns the intersection (common elements) of sets s1 and s2.',
          inputExample: 's1 = {1, 2, 3}, s2 = {2, 3, 4}',
          outputExample: '[2, 3]',
          constraints: ['Return list or set.'],
          templates: {
            python: `def get_intersection(s1, s2):\n    return s1.intersection(s2)\n`,
            javascript: `function getIntersection(s1, s2) {\n    return new Set([...s1].filter(x => s2.has(x)));\n}\n`,
            java: `public static java.util.Set<Object> getIntersection(java.util.Set<Object> s1, java.util.Set<Object> s2) {\n    java.util.Set<Object> res = new java.util.HashSet<>(s1);\n    res.retainAll(s2);\n    return res;\n}\n`
          },
          verifyKeyword: (code) => code.includes('intersection') || code.includes('filter') || code.includes('retainAll')
        },
        {
          id: 'ds-set-union',
          title: 'Union',
          desc: 'Write a function that calculates and returns the union (all unique elements) of sets s1 and s2.',
          inputExample: 's1 = {1, 2}, s2 = {3, 4}',
          outputExample: '[1, 2, 3, 4]',
          constraints: ['Unique combined list.'],
          templates: {
            python: `def get_union(s1, s2):\n    return s1.union(s2)\n`,
            javascript: `function getUnion(s1, s2) {\n    return new Set([...s1, ...s2]);\n}\n`,
            java: `public static java.util.Set<Object> getUnion(java.util.Set<Object> s1, java.util.Set<Object> s2) {\n    java.util.Set<Object> res = new java.util.HashSet<>(s1);\n    res.addAll(s2);\n    return res;\n}\n`
          },
          verifyKeyword: (code) => code.includes('union') || code.includes('spread') || code.includes('addAll')
        },
        {
          id: 'ds-set-diff',
          title: 'Difference',
          desc: 'Write a function that returns the difference of set s1 and set s2 (items in s1 but not in s2).',
          inputExample: 's1 = {1, 2, 3}, s2 = {2, 3}',
          outputExample: '[1]',
          constraints: ['Order is not important.'],
          templates: {
            python: `def get_difference(s1, s2):\n    return s1.difference(s2)\n`,
            javascript: `function getDifference(s1, s2) {\n    return new Set([...s1].filter(x => !s2.has(x)));\n}\n`,
            java: `public static java.util.Set<Object> getDifference(java.util.Set<Object> s1, java.util.Set<Object> s2) {\n    java.util.Set<Object> res = new java.util.HashSet<>(s1);\n    res.removeAll(s2);\n    return res;\n}\n`
          },
          verifyKeyword: (code) => code.includes('difference') || code.includes('filter') || code.includes('removeAll')
        },
        {
          id: 'ds-set-subset',
          title: 'Subset Check',
          desc: 'Write a function that checks if set s1 is a subset of set s2, returning true or false.',
          inputExample: 's1 = {1, 2}, s2 = {1, 2, 3}',
          outputExample: 'true',
          constraints: ['Boolean check.'],
          templates: {
            python: `def is_subset(s1, s2):\n    return s1.issubset(s2)\n`,
            javascript: `function isSubset(s1, s2) {\n    return [...s1].every(x => s2.has(x));\n}\n`,
            java: `public static boolean isSubset(java.util.Set<Object> s1, java.util.Set<Object> s2) {\n    return s2.containsAll(s1);\n}\n`
          },
          verifyKeyword: (code) => code.includes('issubset') || code.includes('every') || code.includes('containsAll')
        },
        {
          id: 'ds-set-clear',
          title: 'Clear Set',
          desc: 'Write a function that clears all elements from set s and returns the empty set.',
          inputExample: 's = {1, 2, 3}',
          outputExample: '[]',
          constraints: ['Set must be empty.'],
          templates: {
            python: `def clear_set(s):\n    s.clear()\n    return s\n`,
            javascript: `function clearSet(s) {\n    s.clear();\n    return s;\n}\n`,
            java: `public static java.util.Set<Object> clearSet(java.util.Set<Object> s) {\n    s.clear();\n    return s;\n}\n`
          },
          verifyKeyword: (code) => code.includes('clear')
        },
        {
          id: 'ds-set-symdiff',
          title: 'Symmetric Difference',
          desc: 'Write a function that returns elements present in either set s1 or set s2, but not in both.',
          inputExample: 's1 = {1, 2}, s2 = {2, 3}',
          outputExample: '[1, 3]',
          constraints: ['Unique values in either set.'],
          templates: {
            python: `def symmetric_diff(s1, s2):\n    return s1.symmetric_difference(s2)\n`,
            javascript: `function symmetricDiff(s1, s2) {\n    const diff = new Set([...s1].filter(x => !s2.has(x)));\n    for (let x of s2) if (!s1.has(x)) diff.add(x);\n    return diff;\n}\n`,
            java: `public static java.util.Set<Object> symmetricDiff(java.util.Set<Object> s1, java.util.Set<Object> s2) {\n    java.util.Set<Object> res = new java.util.HashSet<>(s1);\n    res.addAll(s2);\n    java.util.Set<Object> common = new java.util.HashSet<>(s1);\n    common.retainAll(s2);\n    res.removeAll(common);\n    return res;\n}\n`
          },
          verifyKeyword: (code) => code.includes('symmetric') || code.includes('filter') || code.includes('retainAll')
        },
        {
          id: 'ds-set-len',
          title: 'Set Length',
          desc: 'Write a function that returns the total count of elements inside set s.',
          inputExample: 's = {1, 2, 3, 4}',
          outputExample: '4',
          constraints: ['Returns integer.'],
          templates: {
            python: `def set_len(s):\n    return len(s)\n`,
            javascript: `function setLen(s) {\n    return s.size;\n}\n`,
            java: `public static int setLen(java.util.Set<Object> s) {\n    return s.size();\n}\n`
          },
          verifyKeyword: (code) => code.includes('len') || code.includes('size')
        },
        {
          id: 'ds-set-unique',
          title: 'Remove Duplicates',
          desc: 'Write a function that converts list l to a set to remove all duplicates, and returns it.',
          inputExample: 'l = [1, 2, 2, 3, 1]',
          outputExample: '[1, 2, 3]',
          constraints: ['Order does not matter.'],
          templates: {
            python: `def remove_dups(l):\n    return set(l)\n`,
            javascript: `function removeDups(l) {\n    return new Set(l);\n}\n`,
            java: `public static java.util.Set<Integer> removeDups(java.util.List<Integer> l) {\n    return new java.util.HashSet<>(l);\n}\n`
          },
          verifyKeyword: (code) => code.includes('set') || code.includes('Set') || code.includes('HashSet')
        }
      ]
    }
  ]
};
