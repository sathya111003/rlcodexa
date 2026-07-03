const DSA_CONCEPTS = [
  {
    id: "dsa-arrays",
    title: "Arrays",
    icon: "📊",
    description: "Master array traversal, searching, reversing, and the two-pointer technique.",
    order: 1,
    topics: [
      {
        id: "dsa-arr-traversal",
        title: "Array Traversal",
        order: 1,
        modules: [
          {
            id: "dsa-arrays-traversal-mod-01",
            title: "Basic Array Operations",
            order: 1,
            questions: [
              {
                id: "dsa-arrays-traversal-01",
                title: "Linear Search",
                desc: "Search for target in array, return index or -1",
                inputExample: "arr=[4,2,7,1,9],target=7",
                outputExample: "2",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def linear_search(arr,target):\\n    for i,val in enumerate(arr):\\n        if val==target: return i\\n    return -1\\n",
                  javascript: "function linearSearch(arr,target){\\n    for(let i=0;i<arr.length;i++){\\n        if(arr[i]===target) return i;\\n    }\\n    return -1;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[4,2,7,1,9],target=7",
                    expected: "2",
                  },
                  {
                    input: "arr=[1,2,3],target=4",
                    expected: "-1",
                  },
                  {
                    input: "arr=[10],target=10",
                    expected: "0",
                  },
                ],
                verifyKeyword: (c)=>c.includes("for")&&(c.includes("enumerate")||c.includes("i++")),
              },
              {
                id: "dsa-arrays-traversal-02",
                title: "Reverse Array",
                desc: "Reverse array in-place",
                inputExample: "arr=[1,2,3,4,5]",
                outputExample: "[5,4,3,2,1]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def reverse_array(arr):\\n    return arr[::-1]\\n",
                  javascript: "function reverseArray(arr){\\n    return arr.reverse();\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[1,2,3,4,5]",
                    expected: "[5,4,3,2,1]",
                  },
                  {
                    input: "arr=[1]",
                    expected: "[1]",
                  },
                  {
                    input: "arr=[10,20]",
                    expected: "[20,10]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("[::-1]")||c.includes("reverse"),
              },
              {
                id: "dsa-arrays-traversal-03",
                title: "Find Min and Max",
                desc: "Return [min,max] from array",
                inputExample: "arr=[3,1,8,2,5]",
                outputExample: "[1,8]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def find_min_max(arr):\\n    return [min(arr),max(arr)]\\n",
                  javascript: "function findMinMax(arr){\\n    return [Math.min(...arr),Math.max(...arr)];\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[3,1,8,2,5]",
                    expected: "[1,8]",
                  },
                  {
                    input: "arr=[7,7,7]",
                    expected: "[7,7]",
                  },
                  {
                    input: "arr=[-5,-1,-10]",
                    expected: "[-10,-1]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("min")&&c.includes("max"),
              },
              {
                id: "dsa-arrays-traversal-04",
                title: "Sum of Array",
                desc: "Return sum of all elements",
                inputExample: "arr=[1,2,3,4,5]",
                outputExample: "15",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def array_sum(arr):\\n    return sum(arr)\\n",
                  javascript: "function arraySum(arr){\\n    return arr.reduce((a,b)=>a+b,0);\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[1,2,3,4,5]",
                    expected: "15",
                  },
                  {
                    input: "arr=[0,0,0]",
                    expected: "0",
                  },
                  {
                    input: "arr=[-1,1]",
                    expected: "0",
                  },
                ],
                verifyKeyword: (c)=>c.includes("sum")||c.includes("reduce"),
              },
              {
                id: "dsa-arrays-traversal-05",
                title: "Count Occurrences",
                desc: "Count how many times target appears",
                inputExample: "arr=[1,2,2,3,2,4],target=2",
                outputExample: "3",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def count_occurrences(arr,target):\\n    return arr.count(target)\\n",
                  javascript: "function countOccurrences(arr,target){\\n    return arr.filter(x=>x===target).length;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[1,2,2,3,2,4],target=2",
                    expected: "3",
                  },
                  {
                    input: "arr=[1,1,1],target=1",
                    expected: "3",
                  },
                  {
                    input: "arr=[1,2,3],target=4",
                    expected: "0",
                  },
                ],
                verifyKeyword: (c)=>c.includes("count")||c.includes("filter"),
              },
              {
                id: "dsa-arrays-traversal-06",
                title: "Check Sorted",
                desc: "Return true if array is sorted ascending",
                inputExample: "arr=[1,2,3,4,5]",
                outputExample: "true",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def is_sorted(arr):\\n    return all(arr[i]<=arr[i+1] for i in range(len(arr)-1))\\n",
                  javascript: "function isSorted(arr){\\n    for(let i=1;i<arr.length;i++){\\n        if(arr[i]<arr[i-1]) return false;\\n    }\\n    return true;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[1,2,3,4,5]",
                    expected: "true",
                  },
                  {
                    input: "arr=[3,1,2]",
                    expected: "false",
                  },
                  {
                    input: "arr=[1,1,1]",
                    expected: "true",
                  },
                ],
                verifyKeyword: (c)=>c.includes("sorted")||c.includes("arr[i] < arr[i-1]"),
              },
              {
                id: "dsa-arrays-traversal-07",
                title: "Remove Duplicates Sorted",
                desc: "Remove dupes in-place, return length",
                inputExample: "arr=[1,1,2,2,3,4,4]",
                outputExample: "4",
                constraints: [
                  "Array sorted",
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def remove_duplicates(arr):\\n    if not arr: return 0\\n    j=0\\n    for i in range(1,len(arr)):\\n        if arr[i]!=arr[j]:\\n            j+=1\\n            arr[j]=arr[i]\\n    return j+1\\n",
                  javascript: "function removeDuplicates(arr){\\n    if(arr.length===0) return 0;\\n    let j=0;\\n    for(let i=1;i<arr.length;i++){\\n        if(arr[i]!==arr[j]){\\n            j++;\\n            arr[j]=arr[i];\\n        }\\n    }\\n    return j+1;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[1,1,2,2,3,4,4]",
                    expected: "4",
                  },
                  {
                    input: "arr=[1,2,3]",
                    expected: "3",
                  },
                  {
                    input: "arr=[5,5,5]",
                    expected: "1",
                  },
                ],
                verifyKeyword: (c)=>c.includes("j+=1")||c.includes("j++"),
              },
              {
                id: "dsa-arrays-traversal-08",
                title: "Left Rotate by One",
                desc: "Left-rotate array by one position",
                inputExample: "arr=[1,2,3,4,5]",
                outputExample: "[2,3,4,5,1]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def left_rotate(arr):\\n    return arr[1:]+arr[:1] if arr else []\\n",
                  javascript: "function leftRotate(arr){\\n    return arr.length?[...arr.slice(1),arr[0]]:[];\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[1,2,3,4,5]",
                    expected: "[2,3,4,5,1]",
                  },
                  {
                    input: "arr=[1]",
                    expected: "[1]",
                  },
                  {
                    input: "arr=[]",
                    expected: "[]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("slice")||c.includes("[1:]"),
              },
              {
                id: "dsa-arrays-traversal-09",
                title: "Move Zeros to End",
                desc: "Move all zeros to end, preserve order",
                inputExample: "arr=[0,1,0,3,12]",
                outputExample: "[1,3,12,0,0]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def move_zeros(arr):\\n    nz=[x for x in arr if x!=0]\\n    return nz+[0]*(len(arr)-len(nz))\\n",
                  javascript: "function moveZeros(arr){\\n    const nz=arr.filter(x=>x!==0);\\n    return [...nz,...Array(arr.length-nz.length).fill(0)];\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[0,1,0,3,12]",
                    expected: "[1,3,12,0,0]",
                  },
                  {
                    input: "arr=[0,0,1]",
                    expected: "[1,0,0]",
                  },
                  {
                    input: "arr=[1,2,3]",
                    expected: "[1,2,3]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("filter")&&c.includes("!==0"),
              },
              {
                id: "dsa-arrays-traversal-10",
                title: "Find Second Largest",
                desc: "Return second largest element",
                inputExample: "arr=[10,5,8,20,3]",
                outputExample: "10",
                constraints: [
                  "2<=len<=10^4",
                ],
                templates: {
                  python: "def second_largest(arr):\\n    u=sorted(set(arr))\\n    return u[-2] if len(u)>=2 else None\\n",
                  javascript: "function secondLargest(arr){\\n    const u=[...new Set(arr)].sort((a,b)=>a-b);\\n    return u.length>=2?u[u.length-2]:null;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[10,5,8,20,3]",
                    expected: "10",
                  },
                  {
                    input: "arr=[1,2,3]",
                    expected: "2",
                  },
                  {
                    input: "arr=[5,5,5]",
                    expected: "null",
                  },
                ],
                verifyKeyword: (c)=>c.includes("sorted")||c.includes("sort"),
              },
            ],
          },
          {
            id: "dsa-arrays-traversal-mod-02",
            title: "Advanced Array Problems",
            order: 2,
            questions: [
              {
                id: "dsa-arrays-traversal-11",
                title: "Find Missing Number",
                desc: "Find missing number in 0..n array",
                inputExample: "arr=[3,0,1]",
                outputExample: "2",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def missing_number(arr):\\n    n=len(arr)\\n    return n*(n+1)//2-sum(arr)\\n",
                  javascript: "function missingNumber(arr){\\n    const n=arr.length;\\n    return n*(n+1)/2-arr.reduce((a,b)=>a+b,0);\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[3,0,1]",
                    expected: "2",
                  },
                  {
                    input: "arr=[0,1]",
                    expected: "2",
                  },
                  {
                    input: "arr=[1]",
                    expected: "0",
                  },
                ],
                verifyKeyword: (c)=>c.includes("sum")||c.includes("reduce"),
              },
              {
                id: "dsa-arrays-traversal-12",
                title: "Find Duplicate",
                desc: "Find duplicate in n+1 sized array 1..n",
                inputExample: "arr=[1,3,4,2,2]",
                outputExample: "2",
                constraints: [
                  "2<=len<=10^4",
                ],
                templates: {
                  python: "def find_duplicate(arr):\\n    seen=set()\\n    for v in arr:\\n        if v in seen: return v\\n        seen.add(v)\\n    return -1\\n",
                  javascript: "function findDuplicate(arr){\\n    const seen=new Set();\\n    for(let v of arr){\\n        if(seen.has(v)) return v;\\n        seen.add(v);\\n    }\\n    return -1;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[1,3,4,2,2]",
                    expected: "2",
                  },
                  {
                    input: "arr=[3,1,3]",
                    expected: "3",
                  },
                  {
                    input: "arr=[1,1]",
                    expected: "1",
                  },
                ],
                verifyKeyword: (c)=>c.includes("Set")||c.includes("set()"),
              },
              {
                id: "dsa-arrays-traversal-13",
                title: "Majority Element",
                desc: "Find element appearing >n/2 times",
                inputExample: "arr=[3,2,3]",
                outputExample: "3",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def majority_element(arr):\\n    c=None; candidate=None\\n    for v in arr:\\n        if c==0 or c==None: candidate=v\\n        c=(c+1 if v==candidate else c-1) if c is not None else 1\\n    return candidate\\n",
                  javascript: "function majorityElement(arr){\\n    let count=0,candidate=null;\\n    for(let v of arr){\\n        if(count===0) candidate=v;\\n        count+=v===candidate?1:-1;\\n    }\\n    return candidate;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[3,2,3]",
                    expected: "3",
                  },
                  {
                    input: "arr=[2,2,1,1,1,2,2]",
                    expected: "2",
                  },
                  {
                    input: "arr=[1]",
                    expected: "1",
                  },
                ],
                verifyKeyword: (c)=>c.includes("candidate")&&c.includes("count"),
              },
              {
                id: "dsa-arrays-traversal-14",
                title: "Max Subarray (Kadane)",
                desc: "Find max sum of any contiguous subarray",
                inputExample: "arr=[-2,1,-3,4,-1,2,1,-5,4]",
                outputExample: "6",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def max_subarray(arr):\\n    me=ms=arr[0]\\n    for v in arr[1:]:\\n        me=max(v,me+v)\\n        ms=max(ms,me)\\n    return ms\\n",
                  javascript: "function maxSubarray(arr){\\n    let me=arr[0],ms=arr[0];\\n    for(let i=1;i<arr.length;i++){\\n        me=Math.max(arr[i],me+arr[i]);\\n        ms=Math.max(ms,me);\\n    }\\n    return ms;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[-2,1,-3,4,-1,2,1,-5,4]",
                    expected: "6",
                  },
                  {
                    input: "arr=[1]",
                    expected: "1",
                  },
                  {
                    input: "arr=[-1,-2]",
                    expected: "-1",
                  },
                ],
                verifyKeyword: (c)=>c.includes("me")&&c.includes("ms"),
              },
              {
                id: "dsa-arrays-traversal-15",
                title: "Intersection of Two Arrays",
                desc: "Return common elements without duplicates",
                inputExample: "arr1=[1,2,2,1],arr2=[2,2]",
                outputExample: "[2]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def intersection(a,b):\\n    return list(set(a)&set(b))\\n",
                  javascript: "function intersection(a,b){\\n    const s=new Set(a);\\n    return [...new Set(b.filter(x=>s.has(x)))];\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr1=[1,2,2,1],arr2=[2,2]",
                    expected: "[2]",
                  },
                  {
                    input: "arr1=[4,9,5],arr2=[9,4,9,8,4]",
                    expected: "[4,9]",
                  },
                  {
                    input: "arr1=[1,2],arr2=[3,4]",
                    expected: "[]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("Set")||c.includes("set("),
              },
              {
                id: "dsa-arrays-traversal-16",
                title: "Union of Two Arrays",
                desc: "Return all distinct elements from both",
                inputExample: "arr1=[1,2,3],arr2=[2,3,4]",
                outputExample: "[1,2,3,4]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def union(a,b):\\n    return list(set(a)|set(b))\\n",
                  javascript: "function union(a,b){\\n    return [...new Set([...a,...b])];\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr1=[1,2,3],arr2=[2,3,4]",
                    expected: "[1,2,3,4]",
                  },
                  {
                    input: "arr1=[1,1],arr2=[1]",
                    expected: "[1]",
                  },
                  {
                    input: "arr1=[],arr2=[1,2]",
                    expected: "[1,2]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("Set")||c.includes("set("),
              },
              {
                id: "dsa-arrays-traversal-17",
                title: "Array Chunk",
                desc: "Split array into chunks of given size",
                inputExample: "arr=[1,2,3,4,5],size=2",
                outputExample: "[[1,2],[3,4],[5]]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def chunk(arr,size):\\n    return [arr[i:i+size] for i in range(0,len(arr),size)]\\n",
                  javascript: "function chunk(arr,size){\\n    const r=[];\\n    for(let i=0;i<arr.length;i+=size) r.push(arr.slice(i,i+size));\\n    return r;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[1,2,3,4,5],size=2",
                    expected: "[[1,2],[3,4],[5]]",
                  },
                  {
                    input: "arr=[1,2,3],size=1",
                    expected: "[[1],[2],[3]]",
                  },
                  {
                    input: "arr=[1,2],size=5",
                    expected: "[[1,2]]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("range")||c.includes("i+=size"),
              },
              {
                id: "dsa-arrays-traversal-18",
                title: "Flatten Nested Array",
                desc: "Flatten a nested array to single level",
                inputExample: "arr=[1,[2,[3,4],5],6]",
                outputExample: "[1,2,3,4,5,6]",
                constraints: [
                  "max depth<=10",
                ],
                templates: {
                  python: "def flatten(arr):\\n    r=[]\\n    for i in arr:\\n        if isinstance(i,list): r.extend(flatten(i))\\n        else: r.append(i)\\n    return r\\n",
                  javascript: "function flatten(arr){\\n    const r=[];\\n    for(let i of arr){\\n        if(Array.isArray(i)) r.push(...flatten(i));\\n        else r.push(i);\\n    }\\n    return r;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[1,[2,[3,4],5],6]",
                    expected: "[1,2,3,4,5,6]",
                  },
                  {
                    input: "arr=[1,2,3]",
                    expected: "[1,2,3]",
                  },
                  {
                    input: "arr=[[[]]]",
                    expected: "[]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("isinstance")||c.includes("Array.isArray"),
              },
              {
                id: "dsa-arrays-traversal-19",
                title: "Product Except Self",
                desc: "Product of all elements except self (no division)",
                inputExample: "arr=[1,2,3,4]",
                outputExample: "[24,12,8,6]",
                constraints: [
                  "2<=len<=10^4",
                ],
                templates: {
                  python: "def product_except_self(arr):\\n    n=len(arr); r=[1]*n; l=1\\n    for i in range(n): r[i]=l; l*=arr[i]\\n    ri=1\\n    for i in range(n-1,-1,-1): r[i]*=ri; ri*=arr[i]\\n    return r\\n",
                  javascript: "function productExceptSelf(arr){\\n    const n=arr.length,r=new Array(n).fill(1);\\n    let l=1; for(let i=0;i<n;i++){r[i]=l;l*=arr[i];}\\n    let ri=1; for(let i=n-1;i>=0;i--){r[i]*=ri;ri*=arr[i];}\\n    return r;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[1,2,3,4]",
                    expected: "[24,12,8,6]",
                  },
                  {
                    input: "arr=[-1,1,0,-3,3]",
                    expected: "[0,0,9,0,0]",
                  },
                  {
                    input: "arr=[2,3]",
                    expected: "[3,2]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("left")&&c.includes("right"),
              },
              {
                id: "dsa-arrays-traversal-20",
                title: "Trapping Rain Water",
                desc: "Calculate trapped water between bars",
                inputExample: "height=[0,1,0,2,1,0,1,3,2,1,2,1]",
                outputExample: "6",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def trap_rain(height):\\n    n=len(height)\\n    if n<3: return 0\\n    l=[0]*n; r=[0]*n\\n    l[0]=height[0]\\n    for i in range(1,n): l[i]=max(l[i-1],height[i])\\n    r[n-1]=height[n-1]\\n    for i in range(n-2,-1,-1): r[i]=max(r[i+1],height[i])\\n    w=0\\n    for i in range(n): w+=min(l[i],r[i])-height[i]\\n    return w\\n",
                  javascript: "function trapRain(height){\\n    const n=height.length;\\n    if(n<3) return 0;\\n    const l=new Array(n),r=new Array(n);\\n    l[0]=height[0];\\n    for(let i=1;i<n;i++) l[i]=Math.max(l[i-1],height[i]);\\n    r[n-1]=height[n-1];\\n    for(let i=n-2;i>=0;i--) r[i]=Math.max(r[i+1],height[i]);\\n    let w=0;\\n    for(let i=0;i<n;i++) w+=Math.min(l[i],r[i])-height[i];\\n    return w;\\n}\\n",
                },
                testCases: [
                  {
                    input: "height=[0,1,0,2,1,0,1,3,2,1,2,1]",
                    expected: "6",
                  },
                  {
                    input: "height=[4,2,0,3,2,5]",
                    expected: "9",
                  },
                  {
                    input: "height=[1,2,3]",
                    expected: "0",
                  },
                ],
                verifyKeyword: (c)=>c.includes("l[i]")&&c.includes("r[i]"),
              },
            ],
          },
        ],
      },
      {
        id: "dsa-arr-two-pointer",
        title: "Two Pointer Technique",
        order: 2,
        modules: [
          {
            id: "dsa-arrays-two-pointer-mod-01",
            title: "Two Pointer Problems",
            order: 1,
            questions: [
              {
                id: "dsa-arrays-two-pointer-01",
                title: "Two Sum (Sorted)",
                desc: "Find two numbers in sorted array summing to target",
                inputExample: "arr=[2,7,11,15],target=9",
                outputExample: "[0,1]",
                constraints: [
                  "2<=len<=10^4",
                  "Array sorted",
                ],
                templates: {
                  python: "def two_sum_sorted(arr,target):\\n    l,r=0,len(arr)-1\\n    while l<r:\\n        s=arr[l]+arr[r]\\n        if s==target: return [l,r]\\n        if s<target: l+=1\\n        else: r-=1\\n    return [-1,-1]\\n",
                  javascript: "function twoSumSorted(arr,target){\\n    let l=0,r=arr.length-1;\\n    while(l<r){\\n        const s=arr[l]+arr[r];\\n        if(s===target) return [l,r];\\n        if(s<target) l++;\\n        else r--;\\n    }\\n    return [-1,-1];\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[2,7,11,15],target=9",
                    expected: "[0,1]",
                  },
                  {
                    input: "arr=[1,3,5,7],target=10",
                    expected: "[1,2]",
                  },
                  {
                    input: "arr=[1,2],target=4",
                    expected: "[-1,-1]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("l<r")&&c.includes("while"),
              },
              {
                id: "dsa-arrays-two-pointer-02",
                title: "Remove Duplicates Two-Pointer",
                desc: "Remove dupes in-place using two pointers",
                inputExample: "arr=[0,0,1,1,1,2,2,3,3,4]",
                outputExample: "5",
                constraints: [
                  "Array sorted",
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def remove_dupes(arr):\\n    if not arr: return 0\\n    p=0\\n    for i in range(1,len(arr)):\\n        if arr[i]!=arr[p]: p+=1; arr[p]=arr[i]\\n    return p+1\\n",
                  javascript: "function removeDupes(arr){\\n    if(!arr.length) return 0;\\n    let p=0;\\n    for(let i=1;i<arr.length;i++){\\n        if(arr[i]!==arr[p]){p++;arr[p]=arr[i];}\\n    }\\n    return p+1;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[0,0,1,1,1,2,2,3,3,4]",
                    expected: "5",
                  },
                  {
                    input: "arr=[1,1,2]",
                    expected: "2",
                  },
                  {
                    input: "arr=[1]",
                    expected: "1",
                  },
                ],
                verifyKeyword: (c)=>c.includes("p+=1")||c.includes("p++"),
              },
              {
                id: "dsa-arrays-two-pointer-03",
                title: "Pair Sum Closest to Target",
                desc: "Find pair with sum closest to target",
                inputExample: "arr=[1,3,4,7,10],target=15",
                outputExample: "[4,10]",
                constraints: [
                  "2<=len<=10^4",
                ],
                templates: {
                  python: "def closest_pair(arr,target):\\n    l,r=0,len(arr)-1; cs=float(\"inf\"); res=[arr[l],arr[r]]\\n    while l<r:\\n        s=arr[l]+arr[r]\\n        if abs(s-target)<abs(cs-target): cs=s; res=[arr[l],arr[r]]\\n        if s<target: l+=1\\n        elif s>target: r-=1\\n        else: return res\\n    return res\\n",
                  javascript: "function closestPair(arr,target){\\n    let l=0,r=arr.length-1,cs=Infinity,res=[arr[l],arr[r]];\\n    while(l<r){\\n        const s=arr[l]+arr[r];\\n        if(Math.abs(s-target)<Math.abs(cs-target)){cs=s;res=[arr[l],arr[r]];}\\n        if(s<target) l++;\\n        else if(s>target) r--;\\n        else return res;\\n    }\\n    return res;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[1,3,4,7,10],target=15",
                    expected: "[4,10]",
                  },
                  {
                    input: "arr=[1,2,3,4,5],target=8",
                    expected: "[3,5]",
                  },
                  {
                    input: "arr=[1,2],target=10",
                    expected: "[1,2]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("closest")&&c.includes("l<r"),
              },
              {
                id: "dsa-arrays-two-pointer-04",
                title: "Three Sum",
                desc: "Find all unique triplets summing to zero",
                inputExample: "arr=[-1,0,1,2,-1,-4]",
                outputExample: "[[-1,-1,2],[-1,0,1]]",
                constraints: [
                  "3<=len<=10^3",
                ],
                templates: {
                  python: "def three_sum(arr):\\n    arr.sort(); res=[]; n=len(arr)\\n    for i in range(n-2):\\n        if i>0 and arr[i]==arr[i-1]: continue\\n        l,r=i+1,n-1\\n        while l<r:\\n            s=arr[i]+arr[l]+arr[r]\\n            if s==0:\\n                res.append([arr[i],arr[l],arr[r]])\\n                while l<r and arr[l]==arr[l+1]: l+=1\\n                while l<r and arr[r]==arr[r-1]: r-=1\\n                l+=1; r-=1\\n            elif s<0: l+=1\\n            else: r-=1\\n    return res\\n",
                  javascript: "function threeSum(arr){\\n    arr.sort((a,b)=>a-b); const res=[]; const n=arr.length;\\n    for(let i=0;i<n-2;i++){\\n        if(i>0&&arr[i]===arr[i-1]) continue;\\n        let l=i+1,r=n-1;\\n        while(l<r){\\n            const s=arr[i]+arr[l]+arr[r];\\n            if(s===0){\\n                res.push([arr[i],arr[l],arr[r]]);\\n                while(l<r&&arr[l]===arr[l+1]) l++;\\n                while(l<r&&arr[r]===arr[r-1]) r--;\\n                l++; r--;\\n            } else if(s<0) l++;\\n            else r--;\\n        }\\n    }\\n    return res;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[-1,0,1,2,-1,-4]",
                    expected: "[[-1,-1,2],[-1,0,1]]",
                  },
                  {
                    input: "arr=[0,0,0]",
                    expected: "[[0,0,0]]",
                  },
                  {
                    input: "arr=[1,2,-2,-1]",
                    expected: "[]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("sort")&&c.includes("l<r"),
              },
              {
                id: "dsa-arrays-two-pointer-05",
                title: "Container With Most Water",
                desc: "Find max water area between two lines",
                inputExample: "height=[1,8,6,2,5,4,8,3,7]",
                outputExample: "49",
                constraints: [
                  "2<=len<=10^4",
                ],
                templates: {
                  python: "def max_area(height):\\n    l,r=0,len(height)-1; mw=0\\n    while l<r:\\n        h=min(height[l],height[r]); w=r-l\\n        mw=max(mw,h*w)\\n        if height[l]<height[r]: l+=1\\n        else: r-=1\\n    return mw\\n",
                  javascript: "function maxArea(height){\\n    let l=0,r=height.length-1,mw=0;\\n    while(l<r){\\n        const h=Math.min(height[l],height[r]);\\n        const w=r-l; mw=Math.max(mw,h*w);\\n        if(height[l]<height[r]) l++;\\n        else r--;\\n    }\\n    return mw;\\n}\\n",
                },
                testCases: [
                  {
                    input: "height=[1,8,6,2,5,4,8,3,7]",
                    expected: "49",
                  },
                  {
                    input: "height=[1,1]",
                    expected: "1",
                  },
                  {
                    input: "height=[4,3,2,1,4]",
                    expected: "16",
                  },
                ],
                verifyKeyword: (c)=>c.includes("l<r")&&c.includes("max"),
              },
              {
                id: "dsa-arrays-two-pointer-06",
                title: "Sort Colors (Dutch Flag)",
                desc: "Sort array of 0s 1s 2s in-place",
                inputExample: "arr=[2,0,2,1,1,0]",
                outputExample: "[0,0,1,1,2,2]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def sort_colors(arr):\\n    l,m,h=0,0,len(arr)-1\\n    while m<=h:\\n        if arr[m]==0: arr[l],arr[m]=arr[m],arr[l]; l+=1; m+=1\\n        elif arr[m]==1: m+=1\\n        else: arr[m],arr[h]=arr[h],arr[m]; h-=1\\n    return arr\\n",
                  javascript: "function sortColors(arr){\\n    let l=0,m=0,h=arr.length-1;\\n    while(m<=h){\\n        if(arr[m]===0){[arr[l],arr[m]]=[arr[m],arr[l]];l++;m++;}\\n        else if(arr[m]===1) m++;\\n        else {[arr[m],arr[h]]=[arr[h],arr[m]];h--;}\\n    }\\n    return arr;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[2,0,2,1,1,0]",
                    expected: "[0,0,1,1,2,2]",
                  },
                  {
                    input: "arr=[0,1,2]",
                    expected: "[0,1,2]",
                  },
                  {
                    input: "arr=[2,2,2]",
                    expected: "[2,2,2]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("low")||c.includes("mid")&&c.includes("high"),
              },
              {
                id: "dsa-arrays-two-pointer-07",
                title: "Merge Sorted Arrays",
                desc: "Merge two sorted arrays into one",
                inputExample: "arr1=[1,3,5],arr2=[2,4,6]",
                outputExample: "[1,2,3,4,5,6]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def merge_sorted(a,b):\\n    i=j=0; r=[]\\n    while i<len(a) and j<len(b):\\n        if a[i]<b[j]: r.append(a[i]); i+=1\\n        else: r.append(b[j]); j+=1\\n    r.extend(a[i:]); r.extend(b[j:])\\n    return r\\n",
                  javascript: "function mergeSorted(a,b){\\n    const r=[]; let i=0,j=0;\\n    while(i<a.length&&j<b.length){\\n        if(a[i]<b[j]) r.push(a[i++]);\\n        else r.push(b[j++]);\\n    }\\n    while(i<a.length) r.push(a[i++]);\\n    while(j<b.length) r.push(b[j++]);\\n    return r;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr1=[1,3,5],arr2=[2,4,6]",
                    expected: "[1,2,3,4,5,6]",
                  },
                  {
                    input: "arr1=[],arr2=[1]",
                    expected: "[1]",
                  },
                  {
                    input: "arr1=[1,2],arr2=[3]",
                    expected: "[1,2,3]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("while")&&(c.includes("i<")||c.includes("j<")),
              },
              {
                id: "dsa-arrays-two-pointer-08",
                title: "Subarray Sum (Sliding)",
                desc: "Check if contiguous subarray sums to target",
                inputExample: "arr=[1,4,20,3,10,5],target=33",
                outputExample: "true",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def subarray_sum(arr,target):\\n    l=s=0\\n    for r in range(len(arr)):\\n        s+=arr[r]\\n        while s>target and l<=r: s-=arr[l]; l+=1\\n        if s==target: return True\\n    return False\\n",
                  javascript: "function subarraySum(arr,target){\\n    let l=0,s=0;\\n    for(let r=0;r<arr.length;r++){\\n        s+=arr[r];\\n        while(s>target&&l<=r){s-=arr[l];l++;}\\n        if(s===target) return true;\\n    }\\n    return false;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[1,4,20,3,10,5],target=33",
                    expected: "true",
                  },
                  {
                    input: "arr=[1,2,3],target=10",
                    expected: "false",
                  },
                  {
                    input: "arr=[5],target=5",
                    expected: "true",
                  },
                ],
                verifyKeyword: (c)=>c.includes("l<")&&c.includes("s+="),
              },
              {
                id: "dsa-arrays-two-pointer-09",
                title: "Is Subsequence",
                desc: "Check if s is subsequence of t",
                inputExample: "s=\"abc\",t=\"ahbgdc\"",
                outputExample: "true",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def is_subseq(s,t):\\n    i=j=0\\n    while i<len(s) and j<len(t):\\n        if s[i]==t[j]: i+=1\\n        j+=1\\n    return i==len(s)\\n",
                  javascript: "function isSubseq(s,t){\\n    let i=0,j=0;\\n    while(i<s.length&&j<t.length){\\n        if(s[i]===t[j]) i++;\\n        j++;\\n    }\\n    return i===s.length;\\n}\\n",
                },
                testCases: [
                  {
                    input: "s=\"abc\",t=\"ahbgdc\"",
                    expected: "true",
                  },
                  {
                    input: "s=\"axc\",t=\"ahbgdc\"",
                    expected: "false",
                  },
                  {
                    input: "s=\"\",t=\"abc\"",
                    expected: "true",
                  },
                ],
                verifyKeyword: (c)=>c.includes("i<")&&c.includes("j<"),
              },
              {
                id: "dsa-arrays-two-pointer-10",
                title: "Palindrome Check (Two-Pointer)",
                desc: "Check if string is palindrome using two pointers",
                inputExample: "s=\"racecar\"",
                outputExample: "true",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def is_palindrome(s):\\n    l,r=0,len(s)-1\\n    while l<r:\\n        if s[l]!=s[r]: return False\\n        l+=1; r-=1\\n    return True\\n",
                  javascript: "function isPalindrome(s){\\n    let l=0,r=s.length-1;\\n    while(l<r){\\n        if(s[l]!==s[r]) return false;\\n        l++; r--;\\n    }\\n    return true;\\n}\\n",
                },
                testCases: [
                  {
                    input: "s=\"racecar\"",
                    expected: "true",
                  },
                  {
                    input: "s=\"hello\"",
                    expected: "false",
                  },
                  {
                    input: "s=\"a\"",
                    expected: "true",
                  },
                ],
                verifyKeyword: (c)=>c.includes("l<r")&&c.includes("l+"),
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "dsa-linkedlist",
    title: "Linked Lists",
    icon: "🔗",
    description: "Understand linked list fundamentals — finding middle, cycle detection with slow/fast pointers.",
    order: 2,
    topics: [
      {
        id: "dsa-ll-singly",
        title: "Singly Linked List",
        order: 1,
        modules: [
          {
            id: "dsa-linkedlist-singly-mod-01",
            title: "Singly Linked List Operations",
            order: 1,
            questions: [
              {
                id: "dsa-linkedlist-singly-01",
                title: "Find Middle",
                desc: "Find middle element using slow/fast pointers",
                inputExample: "list=[1,2,3,4,5]",
                outputExample: "3",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "class Node:\\n    def __init__(self,val=0,next=None): self.val=val; self.next=next\\ndef find_middle(head):\\n    s=f=head\\n    while f and f.next: s=s.next; f=f.next.next\\n    return s.val if s else None\\n",
                  javascript: "class Node{constructor(val=0,next=null){this.val=val;this.next=next;}}\\nfunction findMiddle(head){\\n    let s=head,f=head;\\n    while(f&&f.next){s=s.next;f=f.next.next;}\\n    return s?s.val:null;\\n}\\n",
                },
                testCases: [
                  {
                    input: "list=[1,2,3,4,5]",
                    expected: "3",
                  },
                  {
                    input: "list=[1]",
                    expected: "1",
                  },
                  {
                    input: "list=[1,2]",
                    expected: "2",
                  },
                ],
                verifyKeyword: (c)=>c.includes("slow")&&c.includes("fast"),
              },
              {
                id: "dsa-linkedlist-singly-02",
                title: "Reverse Linked List",
                desc: "Reverse a linked list iteratively",
                inputExample: "list=[1,2,3,4,5]",
                outputExample: "[5,4,3,2,1]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def reverse_list(head):\\n    prev=None; curr=head\\n    while curr:\\n        nxt=curr.next; curr.next=prev\\n        prev=curr; curr=nxt\\n    return prev\\n",
                  javascript: "function reverseList(head){\\n    let prev=null,curr=head;\\n    while(curr){\\n        const nxt=curr.next; curr.next=prev;\\n        prev=curr; curr=nxt;\\n    }\\n    return prev;\\n}\\n",
                },
                testCases: [
                  {
                    input: "list=[1,2,3,4,5]",
                    expected: "[5,4,3,2,1]",
                  },
                  {
                    input: "list=[1]",
                    expected: "[1]",
                  },
                  {
                    input: "list=[]",
                    expected: "null",
                  },
                ],
                verifyKeyword: (c)=>c.includes("curr")&&c.includes("prev"),
              },
              {
                id: "dsa-linkedlist-singly-03",
                title: "Detect Cycle",
                desc: "Detect cycle in linked list",
                inputExample: "list=[3,2,0,-4],pos=1",
                outputExample: "true",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def has_cycle(head):\\n    s=f=head\\n    while f and f.next:\\n        s=s.next; f=f.next.next\\n        if s==f: return True\\n    return False\\n",
                  javascript: "function hasCycle(head){\\n    let s=head,f=head;\\n    while(f&&f.next){\\n        s=s.next; f=f.next.next;\\n        if(s===f) return true;\\n    }\\n    return false;\\n}\\n",
                },
                testCases: [
                  {
                    input: "list=[3,2,0,-4],pos=1",
                    expected: "true",
                  },
                  {
                    input: "list=[1,2],pos=0",
                    expected: "true",
                  },
                  {
                    input: "list=[1],pos=-1",
                    expected: "false",
                  },
                ],
                verifyKeyword: (c)=>c.includes("slow")&&c.includes("fast"),
              },
              {
                id: "dsa-linkedlist-singly-04",
                title: "Find Nth from End",
                desc: "Return nth node from end",
                inputExample: "list=[1,2,3,4,5],n=2",
                outputExample: "4",
                constraints: [
                  "1<=n<=len",
                ],
                templates: {
                  python: "def nth_from_end(head,n):\\n    s=f=head\\n    for _ in range(n):\\n        if not f: return None\\n        f=f.next\\n    while f: s=s.next; f=f.next\\n    return s.val\\n",
                  javascript: "function nthFromEnd(head,n){\\n    let s=head,f=head;\\n    for(let i=0;i<n;i++){if(!f) return null; f=f.next;}\\n    while(f){s=s.next;f=f.next;}\\n    return s?s.val:null;\\n}\\n",
                },
                testCases: [
                  {
                    input: "list=[1,2,3,4,5],n=2",
                    expected: "4",
                  },
                  {
                    input: "list=[1,2,3],n=1",
                    expected: "3",
                  },
                  {
                    input: "list=[1],n=1",
                    expected: "1",
                  },
                ],
                verifyKeyword: (c)=>c.includes("f=f.next"),
              },
              {
                id: "dsa-linkedlist-singly-05",
                title: "Remove Nth from End",
                desc: "Remove nth node from end",
                inputExample: "list=[1,2,3,4,5],n=2",
                outputExample: "[1,2,3,5]",
                constraints: [
                  "1<=n<=len",
                ],
                templates: {
                  python: "def remove_nth(head,n):\\n    dummy=Node(0,head); s=f=dummy\\n    for _ in range(n+1):\\n        if not f: return head\\n        f=f.next\\n    while f: s=s.next; f=f.next\\n    s.next=s.next.next\\n    return dummy.next\\n",
                  javascript: "function removeNth(head,n){\\n    const dummy=new Node(0,head);\\n    let s=dummy,f=dummy;\\n    for(let i=0;i<=n;i++){if(!f) return head; f=f.next;}\\n    while(f){s=s.next;f=f.next;}\\n    s.next=s.next.next;\\n    return dummy.next;\\n}\\n",
                },
                testCases: [
                  {
                    input: "list=[1,2,3,4,5],n=2",
                    expected: "[1,2,3,5]",
                  },
                  {
                    input: "list=[1],n=1",
                    expected: "[]",
                  },
                  {
                    input: "list=[1,2],n=1",
                    expected: "[1]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("dummy")&&c.includes("next"),
              },
              {
                id: "dsa-linkedlist-singly-06",
                title: "Merge Two Sorted Lists",
                desc: "Merge two sorted linked lists",
                inputExample: "l1=[1,2,4],l2=[1,3,4]",
                outputExample: "[1,1,2,3,4,4]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def merge_two(l1,l2):\\n    dummy=Node(0); curr=dummy\\n    while l1 and l2:\\n        if l1.val<l2.val: curr.next=l1; l1=l1.next\\n        else: curr.next=l2; l2=l2.next\\n        curr=curr.next\\n    curr.next=l1 or l2\\n    return dummy.next\\n",
                  javascript: "function mergeTwo(l1,l2){\\n    const dummy=new Node(0); let curr=dummy;\\n    while(l1&&l2){\\n        if(l1.val<l2.val){curr.next=l1;l1=l1.next;}\\n        else{curr.next=l2;l2=l2.next;}\\n        curr=curr.next;\\n    }\\n    curr.next=l1||l2;\\n    return dummy.next;\\n}\\n",
                },
                testCases: [
                  {
                    input: "l1=[1,2,4],l2=[1,3,4]",
                    expected: "[1,1,2,3,4,4]",
                  },
                  {
                    input: "l1=[],l2=[0]",
                    expected: "[0]",
                  },
                  {
                    input: "l1=[1],l2=[]",
                    expected: "[1]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("dummy")&&c.includes("l1.val"),
              },
              {
                id: "dsa-linkedlist-singly-07",
                title: "Intersection of Two Lists",
                desc: "Find intersection node of two lists",
                inputExample: "listA=[4,1,8,4,5],listB=[5,0,1,8,4,5]",
                outputExample: "8",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def get_intersection(headA,headB):\\n    a=headA; b=headB\\n    while a!=b:\\n        a=a.next if a else headB\\n        b=b.next if b else headA\\n    return a.val if a else None\\n",
                  javascript: "function getIntersection(headA,headB){\\n    let a=headA,b=headB;\\n    while(a!==b){\\n        a=a?a.next:headB;\\n        b=b?b.next:headA;\\n    }\\n    return a?a.val:null;\\n}\\n",
                },
                testCases: [
                  {
                    input: "listA=[4,1,8,4,5],listB=[5,0,1,8,4,5]",
                    expected: "8",
                  },
                  {
                    input: "listA=[1,2,3],listB=[4,5]",
                    expected: "null",
                  },
                  {
                    input: "listA=[1],listB=[1]",
                    expected: "1",
                  },
                ],
                verifyKeyword: (c)=>c.includes("a=a.next"),
              },
              {
                id: "dsa-linkedlist-singly-08",
                title: "Palindrome Linked List",
                desc: "Check if linked list is palindrome",
                inputExample: "list=[1,2,2,1]",
                outputExample: "true",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def is_palindrome_list(head):\\n    s=f=head\\n    while f and f.next: s=s.next; f=f.next.next\\n    prev=None\\n    while s:\\n        nxt=s.next; s.next=prev; prev=s; s=nxt\\n    while prev:\\n        if head.val!=prev.val: return False\\n        head=head.next; prev=prev.next\\n    return True\\n",
                  javascript: "function isPalindromeList(head){\\n    let s=head,f=head;\\n    while(f&&f.next){s=s.next;f=f.next.next;}\\n    let prev=null;\\n    while(s){const nxt=s.next;s.next=prev;prev=s;s=nxt;}\\n    while(prev){\\n        if(head.val!==prev.val) return false;\\n        head=head.next; prev=prev.next;\\n    }\\n    return true;\\n}\\n",
                },
                testCases: [
                  {
                    input: "list=[1,2,2,1]",
                    expected: "true",
                  },
                  {
                    input: "list=[1,2]",
                    expected: "false",
                  },
                  {
                    input: "list=[1]",
                    expected: "true",
                  },
                ],
                verifyKeyword: (c)=>c.includes("prev")&&c.includes("val"),
              },
              {
                id: "dsa-linkedlist-singly-09",
                title: "Remove Duplicates Sorted List",
                desc: "Remove duplicates from sorted list",
                inputExample: "list=[1,1,2,3,3]",
                outputExample: "[1,2,3]",
                constraints: [
                  "List sorted",
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def delete_duplicates(head):\\n    curr=head\\n    while curr and curr.next:\\n        if curr.val==curr.next.val: curr.next=curr.next.next\\n        else: curr=curr.next\\n    return head\\n",
                  javascript: "function deleteDuplicates(head){\\n    let curr=head;\\n    while(curr&&curr.next){\\n        if(curr.val===curr.next.val) curr.next=curr.next.next;\\n        else curr=curr.next;\\n    }\\n    return head;\\n}\\n",
                },
                testCases: [
                  {
                    input: "list=[1,1,2,3,3]",
                    expected: "[1,2,3]",
                  },
                  {
                    input: "list=[1,1,1]",
                    expected: "[1]",
                  },
                  {
                    input: "list=[1,2]",
                    expected: "[1,2]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("curr.val")&&c.includes("curr.next"),
              },
              {
                id: "dsa-linkedlist-singly-10",
                title: "Add Two Numbers",
                desc: "Add two numbers as linked lists",
                inputExample: "l1=[2,4,3],l2=[5,6,4]",
                outputExample: "[7,0,8]",
                constraints: [
                  "1<=len<=100",
                ],
                templates: {
                  python: "def add_two(l1,l2):\\n    dummy=Node(0); curr=dummy; carry=0\\n    while l1 or l2 or carry:\\n        s=(l1.val if l1 else 0)+(l2.val if l2 else 0)+carry\\n        carry=s//10; curr.next=Node(s%10); curr=curr.next\\n        if l1: l1=l1.next\\n        if l2: l2=l2.next\\n    return dummy.next\\n",
                  javascript: "function addTwo(l1,l2){\\n    const dummy=new Node(0); let curr=dummy,carry=0;\\n    while(l1||l2||carry){\\n        const s=(l1?l1.val:0)+(l2?l2.val:0)+carry;\\n        carry=Math.floor(s/10); curr.next=new Node(s%10); curr=curr.next;\\n        if(l1) l1=l1.next;\\n        if(l2) l2=l2.next;\\n    }\\n    return dummy.next;\\n}\\n",
                },
                testCases: [
                  {
                    input: "l1=[2,4,3],l2=[5,6,4]",
                    expected: "[7,0,8]",
                  },
                  {
                    input: "l1=[0],l2=[0]",
                    expected: "[0]",
                  },
                  {
                    input: "l1=[9,9],l2=[1]",
                    expected: "[0,0,1]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("carry")&&c.includes("dummy"),
              },
            ],
          },
        ],
      },
      {
        id: "dsa-ll-advanced",
        title: "Advanced Linked List",
        order: 2,
        modules: [
          {
            id: "dsa-linkedlist-advanced-mod-01",
            title: "Advanced Linked List Problems",
            order: 1,
            questions: [
              {
                id: "dsa-linkedlist-advanced-01",
                title: "Reverse in K-Group",
                desc: "Reverse nodes in k-group",
                inputExample: "list=[1,2,3,4,5],k=2",
                outputExample: "[2,1,4,3,5]",
                constraints: [
                  "1<=len<=10^3",
                ],
                templates: {
                  python: "def reverse_k_group(head,k):\\n    def rev(s,e):\\n        p=None; c=s\\n        while c!=e: n=c.next; c.next=p; p=c; c=n\\n        return p\\n    dummy=Node(0,head); prev=dummy\\n    while True:\\n        kth=prev\\n        for _ in range(k):\\n            kth=kth.next\\n            if not kth: return dummy.next\\n        nxt=kth.next; kth.next=None\\n        rev(prev.next,kth); t=prev.next\\n        prev.next=kth; prev=t\\n",
                  javascript: "function reverseKGroup(head,k){\\n    function rev(s,e){let p=null,c=s;while(c!==e){const n=c.next;c.next=p;p=c;c=n;}return p;}\\n    const dummy=new Node(0,head); let prev=dummy;\\n    while(true){\\n        let kth=prev;\\n        for(let i=0;i<k;i++){kth=kth.next;if(!kth) return dummy.next;}\\n        const nxt=kth.next; kth.next=null;\\n        rev(prev.next,kth); const t=prev.next;\\n        prev.next=kth; prev=t;\\n    }\\n}\\n",
                },
                testCases: [
                  {
                    input: "list=[1,2,3,4,5],k=2",
                    expected: "[2,1,4,3,5]",
                  },
                  {
                    input: "list=[1,2,3,4,5],k=3",
                    expected: "[3,2,1,4,5]",
                  },
                  {
                    input: "list=[1],k=1",
                    expected: "[1]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("rev")&&c.includes("kth"),
              },
              {
                id: "dsa-linkedlist-advanced-02",
                title: "Rotate List",
                desc: "Rotate linked list right by k places",
                inputExample: "list=[1,2,3,4,5],k=2",
                outputExample: "[4,5,1,2,3]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def rotate_right(head,k):\\n    if not head: return None\\n    n=1; tail=head\\n    while tail.next: tail=tail.next; n+=1\\n    tail.next=head; k%=n\\n    for _ in range(n-k): tail=tail.next\\n    head=tail.next; tail.next=None\\n    return head\\n",
                  javascript: "function rotateRight(head,k){\\n    if(!head) return null;\\n    let n=1,tail=head;\\n    while(tail.next){tail=tail.next;n++;}\\n    tail.next=head; k%=n;\\n    for(let i=0;i<n-k;i++) tail=tail.next;\\n    head=tail.next; tail.next=null;\\n    return head;\\n}\\n",
                },
                testCases: [
                  {
                    input: "list=[1,2,3,4,5],k=2",
                    expected: "[4,5,1,2,3]",
                  },
                  {
                    input: "list=[0,1,2],k=4",
                    expected: "[2,0,1]",
                  },
                  {
                    input: "list=[1],k=0",
                    expected: "[1]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("tail")&&c.includes("next"),
              },
              {
                id: "dsa-linkedlist-advanced-03",
                title: "Copy List with Random",
                desc: "Deep copy linked list with random pointers",
                inputExample: "head=[[7,null],[13,0],[11,4],[10,2],[1,0]]",
                outputExample: "same structure",
                constraints: [
                  "1<=len<=10^3",
                ],
                templates: {
                  python: "def copy_random(head):\\n    if not head: return None\\n    m={}; c=head\\n    while c: m[c]=Node(c.val); c=c.next\\n    c=head\\n    while c:\\n        m[c].next=m.get(c.next); m[c].random=m.get(c.random)\\n        c=c.next\\n    return m[head]\\n",
                  javascript: "function copyRandom(head){\\n    if(!head) return null;\\n    const m=new Map(); let c=head;\\n    while(c){m.set(c,new Node(c.val));c=c.next;}\\n    c=head;\\n    while(c){m.get(c).next=m.get(c.next)||null;m.get(c).random=m.get(c.random)||null;c=c.next;}\\n    return m.get(head);\\n}\\n",
                },
                testCases: [
                  {
                    input: "head=[[7,null],[13,0],[11,4],[10,2],[1,0]]",
                    expected: "[[7,null],[13,0],[11,4],[10,2],[1,0]]",
                  },
                  {
                    input: "head=[[1,1],[2,1]]",
                    expected: "[[1,1],[2,1]]",
                  },
                  {
                    input: "head=[[3,null]]",
                    expected: "[[3,null]]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("Map")||c.includes("dict"),
              },
              {
                id: "dsa-linkedlist-advanced-04",
                title: "Sort Linked List",
                desc: "Sort linked list O(n log n)",
                inputExample: "list=[4,2,1,3]",
                outputExample: "[1,2,3,4]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def sort_list(head):\\n    if not head or not head.next: return head\\n    s=f=head\\n    while f.next and f.next.next: s=s.next; f=f.next.next\\n    r=s.next; s.next=None\\n    def merge(a,b):\\n        d=Node(0); c=d\\n        while a and b:\\n            if a.val<b.val: c.next=a; a=a.next\\n            else: c.next=b; b=b.next\\n            c=c.next\\n        c.next=a or b; return d.next\\n    return merge(sort_list(head),sort_list(r))\\n",
                  javascript: "function sortList(head){\\n    if(!head||!head.next) return head;\\n    let s=head,f=head;\\n    while(f.next&&f.next.next){s=s.next;f=f.next.next;}\\n    let r=s.next; s.next=null;\\n    function merge(a,b){\\n        const d=new Node(0); let c=d;\\n        while(a&&b){if(a.val<b.val){c.next=a;a=a.next;}else{c.next=b;b=b.next;}c=c.next;}\\n        c.next=a||b; return d.next;\\n    }\\n    return merge(sortList(head),sortList(r));\\n}\\n",
                },
                testCases: [
                  {
                    input: "list=[4,2,1,3]",
                    expected: "[1,2,3,4]",
                  },
                  {
                    input: "list=[-1,5,3,4,0]",
                    expected: "[-1,0,3,4,5]",
                  },
                  {
                    input: "list=[1]",
                    expected: "[1]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("merge")&&c.includes("sortList"),
              },
              {
                id: "dsa-linkedlist-advanced-05",
                title: "Reorder List",
                desc: "Reorder L0,Ln,L1,Ln-1,...",
                inputExample: "list=[1,2,3,4]",
                outputExample: "[1,4,2,3]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def reorder(head):\\n    if not head: return\\n    s=f=head\\n    while f and f.next: s=s.next; f=f.next.next\\n    p=None; c=s\\n    while c: n=c.next; c.next=p; p=c; c=n\\n    fh=head; sh=p\\n    while sh.next:\\n        fh.next=fh.next; fh=fh.next\\n        sh.next=sh.next; sh=sh.next\\n",
                  javascript: "function reorder(head){\\n    if(!head) return;\\n    let s=head,f=head;\\n    while(f&&f.next){s=s.next;f=f.next.next;}\\n    let p=null,c=s;\\n    while(c){const n=c.next;c.next=p;p=c;c=n;}\\n    let fh=head,sh=p;\\n    while(sh.next){[fh.next,fh]=[sh,fh.next];[sh.next,sh]=[fh,sh.next];}\\n}\\n",
                },
                testCases: [
                  {
                    input: "list=[1,2,3,4]",
                    expected: "[1,4,2,3]",
                  },
                  {
                    input: "list=[1,2,3,4,5]",
                    expected: "[1,5,2,4,3]",
                  },
                  {
                    input: "list=[1]",
                    expected: "[1]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("sh.")&&c.includes("next"),
              },
              {
                id: "dsa-linkedlist-advanced-06",
                title: "Split Linked List in Parts",
                desc: "Split linked list into k parts",
                inputExample: "list=[1,2,3],k=5",
                outputExample: "[[1],[2],[3],[],[]]",
                constraints: [
                  "1<=len<=10^3",
                ],
                templates: {
                  python: "def split_list(head,k):\\n    n=0; c=head\\n    while c: n+=1; c=c.next\\n    size=n//k; rem=n%k; res=[]; c=head\\n    for i in range(k):\\n        res.append(c); cur=size+(1 if i<rem else 0)\\n        for j in range(cur-1):\\n            if c: c=c.next\\n        if c: nxt=c.next; c.next=None; c=nxt\\n    return res\\n",
                  javascript: "function splitList(head,k){\\n    let n=0,c=head;\\n    while(c){n++;c=c.next;}\\n    const size=Math.floor(n/k),rem=n%k; const res=[]; c=head;\\n    for(let i=0;i<k;i++){\\n        res.push(c); const cur=size+(i<rem?1:0);\\n        for(let j=0;j<cur-1&&c;j++) c=c.next;\\n        if(c){const nxt=c.next;c.next=null;c=nxt;}\\n    }\\n    return res;\\n}\\n",
                },
                testCases: [
                  {
                    input: "list=[1,2,3],k=5",
                    expected: "[[1],[2],[3],[],[]]",
                  },
                  {
                    input: "list=[1,2,3,4,5,6,7],k=3",
                    expected: "[[1,2,3],[4,5],[6,7]]",
                  },
                  {
                    input: "list=[]",
                    expected: "[[],[],[]]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("size")&&c.includes("rem"),
              },
              {
                id: "dsa-linkedlist-advanced-07",
                title: "Swap Nodes in Pairs",
                desc: "Swap every two adjacent nodes",
                inputExample: "list=[1,2,3,4]",
                outputExample: "[2,1,4,3]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def swap_pairs(head):\\n    dummy=Node(0,head); prev=dummy\\n    while prev.next and prev.next.next:\\n        a=prev.next; b=a.next\\n        a.next=b.next; b.next=a\\n        prev.next=b; prev=a\\n    return dummy.next\\n",
                  javascript: "function swapPairs(head){\\n    const dummy=new Node(0,head); let prev=dummy;\\n    while(prev.next&&prev.next.next){\\n        const a=prev.next,b=a.next;\\n        a.next=b.next; b.next=a;\\n        prev.next=b; prev=a;\\n    }\\n    return dummy.next;\\n}\\n",
                },
                testCases: [
                  {
                    input: "list=[1,2,3,4]",
                    expected: "[2,1,4,3]",
                  },
                  {
                    input: "list=[1]",
                    expected: "[1]",
                  },
                  {
                    input: "list=[1,2,3]",
                    expected: "[2,1,3]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("prev.next")&&c.includes("b.next"),
              },
              {
                id: "dsa-linkedlist-advanced-08",
                title: "Odd Even Linked List",
                desc: "Group odd before even indexed",
                inputExample: "list=[1,2,3,4,5]",
                outputExample: "[1,3,5,2,4]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def odd_even(head):\\n    if not head: return None\\n    odd=head; even=head.next; ehead=even\\n    while even and even.next:\\n        odd.next=even.next; odd=odd.next\\n        even.next=odd.next; even=even.next\\n    odd.next=ehead\\n    return head\\n",
                  javascript: "function oddEven(head){\\n    if(!head) return null;\\n    let odd=head, even=head.next, ehead=even;\\n    while(even&&even.next){\\n        odd.next=even.next; odd=odd.next;\\n        even.next=odd.next; even=even.next;\\n    }\\n    odd.next=ehead;\\n    return head;\\n}\\n",
                },
                testCases: [
                  {
                    input: "list=[1,2,3,4,5]",
                    expected: "[1,3,5,2,4]",
                  },
                  {
                    input: "list=[2,1,3,5,6,4,7]",
                    expected: "[2,3,6,7,1,5,4]",
                  },
                  {
                    input: "list=[1]",
                    expected: "[1]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("odd")&&c.includes("even"),
              },
              {
                id: "dsa-linkedlist-advanced-09",
                title: "Flatten Multilevel List",
                desc: "Flatten multilevel doubly linked list",
                inputExample: "head=[1,2,null,7,8]",
                outputExample: "[1,7,8,2]",
                constraints: [
                  "1<=len<=10^3",
                ],
                templates: {
                  python: "def flatten_multilevel(head):\\n    c=head\\n    while c:\\n        if c.child:\\n            n=c.next; ch=flatten_multilevel(c.child)\\n            c.next=ch; ch.prev=c\\n            while c.next: c=c.next\\n            if n: c.next=n; n.prev=c\\n            c.child=None\\n        c=c.next\\n    return head\\n",
                  javascript: "function flattenMultilevel(head){\\n    let c=head;\\n    while(c){\\n        if(c.child){\\n            const n=c.next; let ch=flattenMultilevel(c.child);\\n            c.next=ch; ch.prev=c;\\n            while(c.next) c=c.next;\\n            if(n){c.next=n;n.prev=c;}\\n            c.child=null;\\n        }\\n        c=c.next;\\n    }\\n    return head;\\n}\\n",
                },
                testCases: [
                  {
                    input: "head=[1,2,null,7,8]",
                    expected: "[1,7,8,2]",
                  },
                  {
                    input: "head=[1,2,3]",
                    expected: "[1,2,3]",
                  },
                  {
                    input: "head=[1,null,2]",
                    expected: "[1,2]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("child")&&c.includes("flatten"),
              },
              {
                id: "dsa-linkedlist-advanced-10",
                title: "Merge K Sorted Lists",
                desc: "Merge k sorted linked lists",
                inputExample: "lists=[[1,4,5],[1,3,4],[2,6]]",
                outputExample: "[1,1,2,3,4,4,5,6]",
                constraints: [
                  "k<=10^4",
                ],
                templates: {
                  python: "import heapq\\ndef merge_k(lists):\\n    h=[(l.val,i,l) for i,l in enumerate(lists) if l]\\n    heapq.heapify(h); dummy=Node(0); curr=dummy\\n    while h:\\n        v,i,l=heapq.heappop(h)\\n        curr.next=l; curr=curr.next\\n        if l.next: heapq.heappush(h,(l.next.val,i,l.next))\\n    return dummy.next\\n",
                  javascript: "function mergeK(lists){\\n    const pq=lists.filter(h=>h).sort((a,b)=>a.val-b.val);\\n    const dummy=new Node(0); let curr=dummy;\\n    while(pq.length){\\n        const l=pq.shift(); curr.next=l; curr=curr.next;\\n        if(l.next){pq.push(l.next);pq.sort((a,b)=>a.val-b.val);}\\n    }\\n    return dummy.next;\\n}\\n",
                },
                testCases: [
                  {
                    input: "lists=[[1,4,5],[1,3,4],[2,6]]",
                    expected: "[1,1,2,3,4,4,5,6]",
                  },
                  {
                    input: "lists=[[]]",
                    expected: "[]",
                  },
                  {
                    input: "lists=[[1],[0]]",
                    expected: "[0,1]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("heap")||c.includes("pq"),
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "dsa-stack-queue",
    title: "Stacks & Queues",
    icon: "📚",
    description: "Learn stack and queue data structures, LIFO/FIFO principles, and common operations.",
    order: 3,
    topics: [
      {
        id: "dsa-stack",
        title: "Stack",
        order: 1,
        modules: [
          {
            id: "dsa-stack-mod-01",
            title: "Stack Operations",
            order: 1,
            questions: [
              {
                id: "dsa-stack-01",
                title: "Valid Parentheses",
                desc: "Check if brackets are balanced",
                inputExample: "s=\"()[]{}\"",
                outputExample: "true",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def is_valid(s):\\n    m={\"(\":\")\",\"[\":\"]\",\"{\":\"}\"}; st=[]\\n    for c in s:\\n        if c in m: st.append(c)\\n        elif not st or m[st.pop()]!=c: return False\\n    return not st\\n",
                  javascript: "function isValid(s){\\n    const m={\"(\":\")\",\"[\":\"]\",\"{\":\"}\"}; const st=[];\\n    for(const c of s){\\n        if(c in m) st.push(c);\\n        else if(!st.length||m[st.pop()]!==c) return false;\\n    }\\n    return !st.length;\\n}\\n",
                },
                testCases: [
                  {
                    input: "s=\"()[]{}\"",
                    expected: "true",
                  },
                  {
                    input: "s=\"(]\"",
                    expected: "false",
                  },
                  {
                    input: "s=\"({[]})\"",
                    expected: "true",
                  },
                ],
                verifyKeyword: (c)=>c.includes("m[st.pop")||c.includes("m[st."),
              },
              {
                id: "dsa-stack-02",
                title: "Min Stack",
                desc: "Design stack with getMin in O(1)",
                inputExample: "ops=[\"MinStack\",\"push\",\"push\",\"push\",\"getMin\",\"pop\",\"top\",\"getMin\"]",
                outputExample: "[null,null,null,null,-3,null,0,-2]",
                constraints: [
                  "Ops<=3*10^4",
                ],
                templates: {
                  python: "class MinStack:\\n    def __init__(self): self.st=[]; self.m=[]\\n    def push(self,v):\\n        self.st.append(v)\\n        if not self.m or v<=self.m[-1]: self.m.append(v)\\n    def pop(self):\\n        if self.st.pop()==self.m[-1]: self.m.pop()\\n    def top(self): return self.st[-1]\\n    def getMin(self): return self.m[-1]\\n",
                  javascript: "class MinStack{\\n    constructor(){this.st=[];this.m=[];}\\n    push(v){this.st.push(v);if(!this.m.length||v<=this.m[this.m.length-1])this.m.push(v);}\\n    pop(){if(this.st.pop()===this.m[this.m.length-1])this.m.pop();}\\n    top(){return this.st[this.st.length-1];}\\n    getMin(){return this.m[this.m.length-1];}\\n}\\n",
                },
                testCases: [
                  {
                    input: "push(-2),push(0),push(-3),getMin,pop,top,getMin",
                    expected: "[-3,0,-2]",
                  },
                  {
                    input: "push(1),push(2),getMin,pop,getMin",
                    expected: "[1,1]",
                  },
                  {
                    input: "push(5),getMin",
                    expected: "[5]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("MinStack")||c.includes("minStack"),
              },
              {
                id: "dsa-stack-03",
                title: "Next Greater Element",
                desc: "Find next greater element for each",
                inputExample: "arr=[4,5,2,25]",
                outputExample: "[5,25,25,-1]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def next_greater(arr):\\n    st=[]; res=[-1]*len(arr)\\n    for i in range(len(arr)-1,-1,-1):\\n        while st and st[-1]<=arr[i]: st.pop()\\n        if st: res[i]=st[-1]\\n        st.append(arr[i])\\n    return res\\n",
                  javascript: "function nextGreater(arr){\\n    const st=[],res=new Array(arr.length).fill(-1);\\n    for(let i=arr.length-1;i>=0;i--){\\n        while(st.length&&st[st.length-1]<=arr[i]) st.pop();\\n        if(st.length) res[i]=st[st.length-1];\\n        st.push(arr[i]);\\n    }\\n    return res;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[4,5,2,25]",
                    expected: "[5,25,25,-1]",
                  },
                  {
                    input: "arr=[1,2,3]",
                    expected: "[2,3,-1]",
                  },
                  {
                    input: "arr=[3,2,1]",
                    expected: "[-1,-1,-1]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("st.pop")&&c.includes("st[-1]"),
              },
              {
                id: "dsa-stack-04",
                title: "Largest Rectangle in Histogram",
                desc: "Find largest rectangle area",
                inputExample: "heights=[2,1,5,6,2,3]",
                outputExample: "10",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def largest_rect(heights):\\n    st=[]; m=0; h=heights+[0]\\n    for i,val in enumerate(h):\\n        while st and val<h[st[-1]]:\\n            p=h[st.pop()]; w=i if not st else i-st[-1]-1\\n            m=max(m,p*w)\\n        st.append(i)\\n    return m\\n",
                  javascript: "function largestRect(heights){\\n    const st=[]; let m=0; heights.push(0);\\n    for(let i=0;i<heights.length;i++){\\n        while(st.length&&heights[i]<heights[st[st.length-1]]){\\n            const p=heights[st.pop()];\\n            const w=st.length?i-st[st.length-1]-1:i;\\n            m=Math.max(m,p*w);\\n        }\\n        st.push(i);\\n    }\\n    return m;\\n}\\n",
                },
                testCases: [
                  {
                    input: "heights=[2,1,5,6,2,3]",
                    expected: "10",
                  },
                  {
                    input: "heights=[2,4]",
                    expected: "4",
                  },
                  {
                    input: "heights=[0]",
                    expected: "0",
                  },
                ],
                verifyKeyword: (c)=>c.includes("largest")&&c.includes("stack"),
              },
              {
                id: "dsa-stack-05",
                title: "Evaluate Reverse Polish",
                desc: "Evaluate RPN expression",
                inputExample: "tokens=[\"2\",\"1\",\"+\",\"3\",\"*\"]",
                outputExample: "9",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def eval_rpn(tokens):\\n    st=[]\\n    for t in tokens:\\n        if t==\"+\": st.append(st.pop()+st.pop())\\n        elif t==\"-\": a=st.pop(); b=st.pop(); st.append(b-a)\\n        elif t==\"*\": st.append(st.pop()*st.pop())\\n        elif t==\"/\": a=st.pop(); b=st.pop(); st.append(int(b/a))\\n        else: st.append(int(t))\\n    return st[-1]\\n",
                  javascript: "function evalRPN(tokens){\\n    const st=[];\\n    for(const t of tokens){\\n        if(t===\"+\") st.push(st.pop()+st.pop());\\n        else if(t===\"-\"){const a=st.pop(),b=st.pop();st.push(b-a);}\\n        else if(t===\"*\") st.push(st.pop()*st.pop());\\n        else if(t===\"/\"){const a=st.pop(),b=st.pop();st.push(Math.trunc(b/a));}\\n        else st.push(+t);\\n    }\\n    return st[0];\\n}\\n",
                },
                testCases: [
                  {
                    input: "tokens=[\"2\",\"1\",\"+\",\"3\",\"*\"]",
                    expected: "9",
                  },
                  {
                    input: "tokens=[\"4\",\"13\",\"5\",\"/\",\"+\"]",
                    expected: "6",
                  },
                  {
                    input: "tokens=[\"10\",\"6\",\"9\",\"3\",\"+\",\"-11\",\"*\",\"/\",\"*\",\"17\",\"+\",\"5\",\"+\"]",
                    expected: "22",
                  },
                ],
                verifyKeyword: (c)=>c.includes("st.pop()")&&c.includes("st.push"),
              },
              {
                id: "dsa-stack-06",
                title: "Daily Temperatures",
                desc: "Days until warmer temperature",
                inputExample: "temps=[73,74,75,71,69,72,76,73]",
                outputExample: "[1,1,4,2,1,1,0,0]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def daily_temps(temps):\\n    st=[]; res=[0]*len(temps)\\n    for i in range(len(temps)-1,-1,-1):\\n        while st and temps[i]>=temps[st[-1]]: st.pop()\\n        if st: res[i]=st[-1]-i\\n        st.append(i)\\n    return res\\n",
                  javascript: "function dailyTemps(temps){\\n    const st=[],res=new Array(temps.length).fill(0);\\n    for(let i=temps.length-1;i>=0;i--){\\n        while(st.length&&temps[i]>=temps[st[st.length-1]]) st.pop();\\n        if(st.length) res[i]=st[st.length-1]-i;\\n        st.push(i);\\n    }\\n    return res;\\n}\\n",
                },
                testCases: [
                  {
                    input: "temps=[73,74,75,71,69,72,76,73]",
                    expected: "[1,1,4,2,1,1,0,0]",
                  },
                  {
                    input: "temps=[30,40,50,60]",
                    expected: "[1,1,1,0]",
                  },
                  {
                    input: "temps=[90]",
                    expected: "[0]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("st[-1]")&&c.includes("temps"),
              },
              {
                id: "dsa-stack-07",
                title: "Simplify Path",
                desc: "Canonical path simplify",
                inputExample: "path=\"/home//foo/\"",
                outputExample: "\"/home/foo\"",
                constraints: [
                  "1<=len<=3*10^3",
                ],
                templates: {
                  python: "def simplify_path(path):\\n    parts=path.split(\"/\"); st=[]\\n    for p in parts:\\n        if p==\"..\":\\n            if st: st.pop()\\n        elif p and p!=\".\": st.append(p)\\n    return \"/\"+\"/\".join(st)\\n",
                  javascript: "function simplifyPath(path){\\n    const parts=path.split(\"/\"),st=[];\\n    for(const p of parts){\\n        if(p===\"..\"){if(st.length) st.pop();}\\n        else if(p&&p!==\".\") st.push(p);\\n    }\\n    return \"/\"+st.join(\"/\");\\n}\\n",
                },
                testCases: [
                  {
                    input: "path=\"/home//foo/\"",
                    expected: "\"/home/foo\"",
                  },
                  {
                    input: "path=\"/../\"",
                    expected: "\"/\"",
                  },
                  {
                    input: "path=\"/a/./b/../../c/\"",
                    expected: "\"/c\"",
                  },
                ],
                verifyKeyword: (c)=>c.includes("st.pop")&&c.includes(".."),
              },
              {
                id: "dsa-stack-08",
                title: "Decode String",
                desc: "Decode k[encoded] format",
                inputExample: "s=\"3[a]2[bc]\"",
                outputExample: "\"aaabcbc\"",
                constraints: [
                  "1<=len<=30",
                ],
                templates: {
                  python: "def decode_string(s):\\n    ns=[]; ss=[]; num=0; cur=\"\"\\n    for c in s:\\n        if c.isdigit(): num=num*10+int(c)\\n        elif c==\"[\": ns.append(num); ss.append(cur); num=0; cur=\"\"\\n        elif c==\"]\": cur=ss.pop()+cur*ns.pop()\\n        else: cur+=c\\n    return cur\\n",
                  javascript: "function decodeString(s){\\n    const ns=[],ss=[]; let num=0,cur=\"\";\\n    for(const c of s){\\n        if(/\\d/.test(c)) num=num*10+ +c;\\n        else if(c===\"[\"){ns.push(num);ss.push(cur);num=0;cur=\"\";}\\n        else if(c===\"]\") cur=ss.pop()+cur.repeat(ns.pop());\\n        else cur+=c;\\n    }\\n    return cur;\\n}\\n",
                },
                testCases: [
                  {
                    input: "s=\"3[a]2[bc]\"",
                    expected: "\"aaabcbc\"",
                  },
                  {
                    input: "s=\"2[abc]3[cd]ef\"",
                    expected: "\"abcabccdcdcdef\"",
                  },
                  {
                    input: "s=\"ab3[cd]e\"",
                    expected: "\"abcdcdcde\"",
                  },
                ],
                verifyKeyword: (c)=>c.includes("ns.")&&c.includes("ss."),
              },
              {
                id: "dsa-stack-09",
                title: "Asteroid Collision",
                desc: "Simulate asteroid collisions",
                inputExample: "asteroids=[5,10,-5]",
                outputExample: "[5,10]",
                constraints: [
                  "2<=len<=10^4",
                ],
                templates: {
                  python: "def asteroid_collision(asts):\\n    st=[]\\n    for a in asts:\\n        while st and a<0<st[-1]:\\n            if st[-1]<-a: st.pop(); continue\\n            elif st[-1]==-a: st.pop()\\n            break\\n        else: st.append(a)\\n    return st\\n",
                  javascript: "function asteroidCollision(asts){\\n    const st=[];\\n    for(const a of asts){\\n        let f=true;\\n        while(st.length&&a<0&&st[st.length-1]>0){\\n            if(st[st.length-1]<-a){st.pop();continue;}\\n            else if(st[st.length-1]===-a) st.pop();\\n            f=false; break;\\n        }\\n        if(f) st.push(a);\\n    }\\n    return st;\\n}\\n",
                },
                testCases: [
                  {
                    input: "asteroids=[5,10,-5]",
                    expected: "[5,10]",
                  },
                  {
                    input: "asteroids=[8,-8]",
                    expected: "[]",
                  },
                  {
                    input: "asteroids=[10,2,-5]",
                    expected: "[10]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("st[-1]")&&c.includes("collision"),
              },
              {
                id: "dsa-stack-10",
                title: "Remove K Digits",
                desc: "Remove k digits to make smallest number",
                inputExample: "num=\"1432219\",k=3",
                outputExample: "\"1219\"",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def remove_kdigits(num,k):\\n    st=[]\\n    for d in num:\\n        while st and k and st[-1]>d: st.pop(); k-=1\\n        st.append(d)\\n    while k: st.pop(); k-=1\\n    return \"\".join(st).lstrip(\"0\") or \"0\"\\n",
                  javascript: "function removeKdigits(num,k){\\n    const st=[];\\n    for(const d of num){\\n        while(st.length&&k&&st[st.length-1]>d){st.pop();k--;}\\n        st.push(d);\\n    }\\n    while(k){st.pop();k--;}\\n    return st.join(\"\").replace(/^0+/,\"\")||\"0\";\\n}\\n",
                },
                testCases: [
                  {
                    input: "num=\"1432219\",k=3",
                    expected: "\"1219\"",
                  },
                  {
                    input: "num=\"10200\",k=1",
                    expected: "\"200\"",
                  },
                  {
                    input: "num=\"10\",k=2",
                    expected: "\"0\"",
                  },
                ],
                verifyKeyword: (c)=>c.includes("st.pop")&&c.includes("k"),
              },
            ],
          },
        ],
      },
      {
        id: "dsa-queue",
        title: "Queue",
        order: 2,
        modules: [
          {
            id: "dsa-queue-mod-01",
            title: "Queue Operations",
            order: 1,
            questions: [
              {
                id: "dsa-queue-01",
                title: "Implement Queue",
                desc: "Queue using two stacks",
                inputExample: "ops=[\"MyQueue\",\"push\",\"push\",\"peek\",\"pop\",\"empty\"]",
                outputExample: "[null,null,null,1,1,false]",
                constraints: [
                  "Ops<=100",
                ],
                templates: {
                  python: "class MyQueue:\\n    def __init__(self): self.s1=[]; self.s2=[]\\n    def push(self,x): self.s1.append(x)\\n    def pop(self):\\n        if not self.s2:\\n            while self.s1: self.s2.append(self.s1.pop())\\n        return self.s2.pop()\\n    def peek(self):\\n        if not self.s2:\\n            while self.s1: self.s2.append(self.s1.pop())\\n        return self.s2[-1]\\n    def empty(self): return not self.s1 and not self.s2\\n",
                  javascript: "class MyQueue{\\n    constructor(){this.s1=[];this.s2=[];}\\n    push(x){this.s1.push(x);}\\n    pop(){if(!this.s2.length){while(this.s1.length)this.s2.push(this.s1.pop());}return this.s2.pop();}\\n    peek(){if(!this.s2.length){while(this.s1.length)this.s2.push(this.s1.pop());}return this.s2[this.s2.length-1];}\\n    empty(){return !this.s1.length&&!this.s2.length;}\\n}\\n",
                },
                testCases: [
                  {
                    input: "push(1),push(2),peek,pop,empty",
                    expected: "[1,1,false]",
                  },
                  {
                    input: "push(1),pop,empty",
                    expected: "[1,true]",
                  },
                  {
                    input: "push(1),push(2),push(3),pop,pop,empty",
                    expected: "[1,2,false]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("s1")&&c.includes("s2"),
              },
              {
                id: "dsa-queue-02",
                title: "Sliding Window Maximum",
                desc: "Find max in each k-sized window",
                inputExample: "arr=[1,3,-1,-3,5,3,6,7],k=3",
                outputExample: "[3,3,5,5,6,7]",
                constraints: [
                  "1<=len<=10^5",
                ],
                templates: {
                  python: "from collections import deque\\ndef max_sliding(arr,k):\\n    dq=deque(); res=[]\\n    for i,v in enumerate(arr):\\n        while dq and arr[dq[-1]]<v: dq.pop()\\n        dq.append(i)\\n        if dq[0]==i-k: dq.popleft()\\n        if i>=k-1: res.append(arr[dq[0]])\\n    return res\\n",
                  javascript: "function maxSliding(arr,k){\\n    const dq=[],res=[];\\n    for(let i=0;i<arr.length;i++){\\n        while(dq.length&&arr[dq[dq.length-1]]<arr[i]) dq.pop();\\n        dq.push(i);\\n        if(dq[0]===i-k) dq.shift();\\n        if(i>=k-1) res.push(arr[dq[0]]);\\n    }\\n    return res;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[1,3,-1,-3,5,3,6,7],k=3",
                    expected: "[3,3,5,5,6,7]",
                  },
                  {
                    input: "arr=[1],k=1",
                    expected: "[1]",
                  },
                  {
                    input: "arr=[1,-1],k=1",
                    expected: "[1,-1]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("deque")||c.includes("dq"),
              },
              {
                id: "dsa-queue-03",
                title: "Rotting Oranges",
                desc: "Minutes until all oranges rot",
                inputExample: "grid=[[2,1,1],[1,1,0],[0,1,1]]",
                outputExample: "4",
                constraints: [
                  "1<=m,n<=10",
                ],
                templates: {
                  python: "def oranges_rotting(grid):\\n    from collections import deque\\n    q=deque(); f=0; m=len(grid); n=len(grid[0])\\n    for i in range(m):\\n        for j in range(n):\\n            if grid[i][j]==2: q.append((i,j,0))\\n            elif grid[i][j]==1: f+=1\\n    t=0\\n    while q:\\n        x,y,t=q.popleft()\\n        for dx,dy in [(1,0),(-1,0),(0,1),(0,-1)]:\\n            nx,ny=x+dx,y+dy\\n            if 0<=nx<m and 0<=ny<n and grid[nx][ny]==1:\\n                grid[nx][ny]=2; f-=1; q.append((nx,ny,t+1))\\n    return -1 if f else t\\n",
                  javascript: "function orangesRotting(grid){\\n    const q=[]; let f=0,m=grid.length,n=grid[0].length;\\n    for(let i=0;i<m;i++) for(let j=0;j<n;j++)\\n        if(grid[i][j]===2) q.push([i,j,0]);\\n        else if(grid[i][j]===1) f++;\\n    let t=0;\\n    while(q.length){\\n        const [x,y,t]=q.shift();\\n        for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){\\n            const nx=x+dx,ny=y+dy;\\n            if(nx>=0&&nx<m&&ny>=0&&ny<n&&grid[nx][ny]===1){\\n                grid[nx][ny]=2; f--; q.push([nx,ny,t+1]);\\n            }\\n        }\\n    }\\n    return f?-1:t;\\n}\\n",
                },
                testCases: [
                  {
                    input: "grid=[[2,1,1],[1,1,0],[0,1,1]]",
                    expected: "4",
                  },
                  {
                    input: "grid=[[2,1,1],[0,1,1],[1,0,1]]",
                    expected: "-1",
                  },
                  {
                    input: "grid=[[0,2]]",
                    expected: "0",
                  },
                ],
                verifyKeyword: (c)=>c.includes("nx")&&c.includes("ny"),
              },
              {
                id: "dsa-queue-04",
                title: "Number of Islands",
                desc: "Count islands in binary grid",
                inputExample: "grid=[[1,1,0],[1,0,0],[0,0,1]]",
                outputExample: "2",
                constraints: [
                  "1<=m,n<=100",
                ],
                templates: {
                  python: "def num_islands(grid):\\n    if not grid: return 0\\n    m,n=len(grid),len(grid[0]); cnt=0\\n    def bfs(sx,sy):\\n        q=[(sx,sy)]; grid[sx][sy]=0\\n        while q:\\n            x,y=q.pop(0)\\n            for dx,dy in [(1,0),(-1,0),(0,1),(0,-1)]:\\n                nx,ny=x+dx,y+dy\\n                if 0<=nx<m and 0<=ny<n and grid[nx][ny]==1:\\n                    grid[nx][ny]=0; q.append((nx,ny))\\n    for i in range(m):\\n        for j in range(n):\\n            if grid[i][j]==1: cnt+=1; bfs(i,j)\\n    return cnt\\n",
                  javascript: "function numIslands(grid){\\n    if(!grid.length) return 0;\\n    let cnt=0,m=grid.length,n=grid[0].length;\\n    function bfs(sx,sy){\\n        const q=[[sx,sy]]; grid[sx][sy]=0;\\n        while(q.length){\\n            const [x,y]=q.shift();\\n            for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){\\n                const nx=x+dx,ny=y+dy;\\n                if(nx>=0&&nx<m&&ny>=0&&ny<n&&grid[nx][ny]===1){\\n                    grid[nx][ny]=0; q.push([nx,ny]);\\n                }\\n            }\\n        }\\n    }\\n    for(let i=0;i<m;i++) for(let j=0;j<n;j++)\\n        if(grid[i][j]===1){cnt++;bfs(i,j);}\\n    return cnt;\\n}\\n",
                },
                testCases: [
                  {
                    input: "grid=[[1,1,0],[1,0,0],[0,0,1]]",
                    expected: "2",
                  },
                  {
                    input: "grid=[[1,1],[1,1]]",
                    expected: "1",
                  },
                  {
                    input: "grid=[[0,0],[0,0]]",
                    expected: "0",
                  },
                ],
                verifyKeyword: (c)=>c.includes("bfs")||c.includes("BFS"),
              },
              {
                id: "dsa-queue-05",
                title: "First Unique Character",
                desc: "Find first non-repeating char",
                inputExample: "s=\"leetcode\"",
                outputExample: "0",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def first_unique(s):\\n    from collections import Counter\\n    cnt=Counter(s)\\n    for i,c in enumerate(s):\\n        if cnt[c]==1: return i\\n    return -1\\n",
                  javascript: "function firstUnique(s){\\n    const cnt={};\\n    for(const c of s) cnt[c]=(cnt[c]||0)+1;\\n    for(let i=0;i<s.length;i++) if(cnt[s[i]]===1) return i;\\n    return -1;\\n}\\n",
                },
                testCases: [
                  {
                    input: "s=\"leetcode\"",
                    expected: "0",
                  },
                  {
                    input: "s=\"aabb\"",
                    expected: "-1",
                  },
                  {
                    input: "s=\"a\"",
                    expected: "0",
                  },
                ],
                verifyKeyword: (c)=>c.includes("cnt")&&c.includes("1"),
              },
              {
                id: "dsa-queue-06",
                title: "Max Priority Queue",
                desc: "Priority queue from array",
                inputExample: "ops=[\"MaxPQ\",\"push\",\"push\",\"pop\",\"max\"]",
                outputExample: "[null,null,null,null,3,3]",
                constraints: [
                  "Ops<=100",
                ],
                templates: {
                  python: "class MaxPQ:\\n    def __init__(self): self.h=[]\\n    def push(self,v):\\n        self.h.append(v); i=len(self.h)-1\\n        while i>0:\\n            p=(i-1)//2\\n            if self.h[p]>=self.h[i]: break\\n            self.h[p],self.h[i]=self.h[i],self.h[p]; i=p\\n    def pop(self):\\n        if not self.h: return None\\n        r=self.h[0]; last=self.h.pop()\\n        if self.h:\\n            self.h[0]=last; i=0; n=len(self.h)\\n            while True:\\n                l=i*2+1; r=i*2+2; m=i\\n                if l<n and self.h[l]>self.h[m]: m=l\\n                if r<n and self.h[r]>self.h[m]: m=r\\n                if m==i: break\\n                self.h[i],self.h[m]=self.h[m],self.h[i]; i=m\\n        return r\\n    def max(self): return self.h[0] if self.h else None\\n",
                  javascript: "class MaxPQ{\\n    constructor(){this.h=[];}\\n    push(v){\\n        this.h.push(v); let i=this.h.length-1;\\n        while(i>0){const p=(i-1)>>1;if(this.h[p]>=this.h[i])break;[this.h[p],this.h[i]]=[this.h[i],this.h[p]];i=p;}\\n    }\\n    pop(){\\n        if(!this.h.length) return null;\\n        const r=this.h[0]; const last=this.h.pop();\\n        if(this.h.length){this.h[0]=last;let i=0,n=this.h.length;\\n        while(true){let l=i*2+1,r=i*2+2,m=i;if(l<n&&this.h[l]>this.h[m])m=l;if(r<n&&this.h[r]>this.h[m])m=r;if(m===i)break;[this.h[i],this.h[m]]=[this.h[m],this.h[i]];i=m;}}\\n        return r;\\n    }\\n    max(){return this.h.length?this.h[0]:null;}\\n}\\n",
                },
                testCases: [
                  {
                    input: "push(3),push(5),push(1),pop,max",
                    expected: "[5,3]",
                  },
                  {
                    input: "push(1),pop,pop",
                    expected: "[1,null]",
                  },
                  {
                    input: "push(10),max,pop,max",
                    expected: "[10,10,null]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("heap")&&c.includes("pop"),
              },
              {
                id: "dsa-queue-07",
                title: "Binary Tree Level Order",
                desc: "Level order traversal using queue",
                inputExample: "root=[3,9,20,null,null,15,7]",
                outputExample: "[[3],[9,20],[15,7]]",
                constraints: [
                  "1<=len<=2000",
                ],
                templates: {
                  python: "def level_order(root):\\n    if not root: return []\\n    q=[root]; res=[]\\n    while q:\\n        l=[]\\n        for _ in range(len(q)):\\n            n=q.pop(0); l.append(n.val)\\n            if n.left: q.append(n.left)\\n            if n.right: q.append(n.right)\\n        res.append(l)\\n    return res\\n",
                  javascript: "function levelOrder(root){\\n    if(!root) return [];\\n    const q=[root],res=[];\\n    while(q.length){\\n        const l=[];\\n        const len=q.length;\\n        for(let i=0;i<len;i++){\\n            const n=q.shift(); l.push(n.val);\\n            if(n.left) q.push(n.left);\\n            if(n.right) q.push(n.right);\\n        }\\n        res.push(l);\\n    }\\n    return res;\\n}\\n",
                },
                testCases: [
                  {
                    input: "root=[3,9,20,null,null,15,7]",
                    expected: "[[3],[9,20],[15,7]]",
                  },
                  {
                    input: "root=[1]",
                    expected: "[[1]]",
                  },
                  {
                    input: "root=[]",
                    expected: "[]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("q.shift")||c.includes("q.pop"),
              },
              {
                id: "dsa-queue-08",
                title: "Shortest Path in Binary Matrix",
                desc: "Shortest path in binary matrix",
                inputExample: "grid=[[0,1],[1,0]]",
                outputExample: "2",
                constraints: [
                  "1<=n<=100",
                ],
                templates: {
                  python: "def shortest_path(grid):\\n    n=len(grid)\\n    if grid[0][0] or grid[n-1][n-1]: return -1\\n    q=[(0,0,1)]; grid[0][0]=1\\n    for x,y,d in q:\\n        if x==n-1 and y==n-1: return d\\n        for dx in [-1,0,1]:\\n            for dy in [-1,0,1]:\\n                nx,ny=x+dx,y+dy\\n                if 0<=nx<n and 0<=ny<n and not grid[nx][ny]:\\n                    grid[nx][ny]=1; q.append((nx,ny,d+1))\\n    return -1\\n",
                  javascript: "function shortestPath(grid){\\n    const n=grid.length;\\n    if(grid[0][0]||grid[n-1][n-1]) return -1;\\n    const q=[[0,0,1]]; grid[0][0]=1;\\n    while(q.length){\\n        const [x,y,d]=q.shift();\\n        if(x===n-1&&y===n-1) return d;\\n        for(let dx=-1;dx<=1;dx++) for(let dy=-1;dy<=1;dy++){\\n            const nx=x+dx,ny=y+dy;\\n            if(nx>=0&&nx<n&&ny>=0&&ny<n&&!grid[nx][ny]){\\n                grid[nx][ny]=1; q.push([nx,ny,d+1]);\\n            }\\n        }\\n    }\\n    return -1;\\n}\\n",
                },
                testCases: [
                  {
                    input: "grid=[[0,1],[1,0]]",
                    expected: "2",
                  },
                  {
                    input: "grid=[[0,0,0],[1,1,0],[1,1,0]]",
                    expected: "4",
                  },
                  {
                    input: "grid=[[1,0],[0,0]]",
                    expected: "-1",
                  },
                ],
                verifyKeyword: (c)=>c.includes("nx")&&c.includes("ny"),
              },
              {
                id: "dsa-queue-09",
                title: "Recent Calls",
                desc: "Count recent requests in time window",
                inputExample: "ops=[\"RecentCounter\",\"ping\",\"ping\",\"ping\",\"ping\"]",
                outputExample: "[null,1,2,3,3]",
                constraints: [
                  "Ops<=10^4",
                ],
                templates: {
                  python: "from collections import deque\\nclass RecentCounter:\\n    def __init__(self): self.q=deque()\\n    def ping(self,t):\\n        self.q.append(t)\\n        while self.q[0]<t-3000: self.q.popleft()\\n        return len(self.q)\\n",
                  javascript: "class RecentCounter{\\n    constructor(){this.q=[];}\\n    ping(t){this.q.push(t);while(this.q[0]<t-3000)this.q.shift();return this.q.length;}\\n}\\n",
                },
                testCases: [
                  {
                    input: "ping(1),ping(100),ping(3001),ping(3002)",
                    expected: "[1,2,3,3]",
                  },
                  {
                    input: "ping(1),ping(2)",
                    expected: "[1,2]",
                  },
                  {
                    input: "ping(1000),ping(2000),ping(3000),ping(4000)",
                    expected: "[1,2,3,3]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("q.pop")||c.includes("q.shift"),
              },
              {
                id: "dsa-queue-10",
                title: "Snakes and Ladders",
                desc: "Min moves in snakes/ladders board",
                inputExample: "board=[[-1,-1],[-1,1]]",
                outputExample: "1",
                constraints: [
                  "1<=n<=20",
                ],
                templates: {
                  python: "def snakes_ladders(board):\\n    n=len(board); cells=[0]*(n*n+1)\\n    idx=1; for i in range(n-1,-1,-1):\\n        if (n-1-i)%2: row=reversed(board[i])\\n        else: row=board[i]\\n        for v in row: cells[idx]=v; idx+=1\\n    q=[(1,0)]; vis=[False]*(n*n+1); vis[1]=True\\n    for pos,m in q:\\n        if pos==n*n: return m\\n        for nxt in range(pos+1,min(pos+6,n*n)+1):\\n            dest=nxt if cells[nxt]==-1 else cells[nxt]\\n            if not vis[dest]: vis[dest]=True; q.append((dest,m+1))\\n    return -1\\n",
                  javascript: "function snakesLadders(board){\\n    const n=board.length; const cells=new Array(n*n+1);\\n    let idx=1;\\n    for(let i=n-1;i>=0;i--){\\n        const row=(n-1-i)%2?[...board[i]].reverse():board[i];\\n        for(const v of row) cells[idx++]=v;\\n    }\\n    const q=[[1,0]]; const vis=new Set(); vis.add(1);\\n    for(const [pos,m] of q){\\n        if(pos===n*n) return m;\\n        const max=Math.min(pos+6,n*n);\\n        for(let nxt=pos+1;nxt<=max;nxt++){\\n            const dest=cells[nxt]===-1?nxt:cells[nxt];\\n            if(!vis.has(dest)){vis.add(dest);q.push([dest,m+1]);}\\n        }\\n    }\\n    return -1;\\n}\\n",
                },
                testCases: [
                  {
                    input: "board=[[-1,-1],[-1,1]]",
                    expected: "1",
                  },
                  {
                    input: "board=[[-1,-1,-1],[-1,-1,-1],[-1,-1,-1]]",
                    expected: "2",
                  },
                  {
                    input: "board=[[-1]]",
                    expected: "0",
                  },
                ],
                verifyKeyword: (c)=>c.includes("cells")&&c.includes("queue"),
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "dsa-sorting",
    title: "Sorting",
    icon: "🔀",
    description: "Implement classic sorting algorithms — bubble sort and merge sort.",
    order: 4,
    topics: [
      {
        id: "dsa-sort-basic",
        title: "Basic Sorting",
        order: 1,
        modules: [
          {
            id: "dsa-sort-basic-mod-01",
            title: "Basic Sorting Algorithms",
            order: 1,
            questions: [
              {
                id: "dsa-sort-basic-01",
                title: "Insertion Sort",
                desc: "Sort array using insertion sort",
                inputExample: "arr=[5,2,4,6,1,3]",
                outputExample: "[1,2,3,4,5,6]",
                constraints: [
                  "1<=len<=10^3",
                ],
                templates: {
                  python: "def insertion_sort(arr):\\n    for i in range(1,len(arr)):\\n        k=arr[i]; j=i-1\\n        while j>=0 and arr[j]>k: arr[j+1]=arr[j]; j-=1\\n        arr[j+1]=k\\n    return arr\\n",
                  javascript: "function insertionSort(arr){\\n    for(let i=1;i<arr.length;i++){\\n        const k=arr[i]; let j=i-1;\\n        while(j>=0&&arr[j]>k){arr[j+1]=arr[j];j--;}\\n        arr[j+1]=k;\\n    }\\n    return arr;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[5,2,4,6,1,3]",
                    expected: "[1,2,3,4,5,6]",
                  },
                  {
                    input: "arr=[1]",
                    expected: "[1]",
                  },
                  {
                    input: "arr=[3,2,1]",
                    expected: "[1,2,3]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("while")&&c.includes("j>=0"),
              },
              {
                id: "dsa-sort-basic-02",
                title: "Selection Sort",
                desc: "Sort array using selection sort",
                inputExample: "arr=[64,25,12,22,11]",
                outputExample: "[11,12,22,25,64]",
                constraints: [
                  "1<=len<=10^3",
                ],
                templates: {
                  python: "def selection_sort(arr):\\n    for i in range(len(arr)):\\n        m=i\\n        for j in range(i+1,len(arr)):\\n            if arr[j]<arr[m]: m=j\\n        arr[i],arr[m]=arr[m],arr[i]\\n    return arr\\n",
                  javascript: "function selectionSort(arr){\\n    for(let i=0;i<arr.length;i++){\\n        let m=i;\\n        for(let j=i+1;j<arr.length;j++)\\n            if(arr[j]<arr[m]) m=j;\\n        [arr[i],arr[m]]=[arr[m],arr[i]];\\n    }\\n    return arr;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[64,25,12,22,11]",
                    expected: "[11,12,22,25,64]",
                  },
                  {
                    input: "arr=[1]",
                    expected: "[1]",
                  },
                  {
                    input: "arr=[5,4,3,2,1]",
                    expected: "[1,2,3,4,5]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("for")&&c.includes("arr[j]<arr[m]"),
              },
              {
                id: "dsa-sort-basic-03",
                title: "Bubble Sort",
                desc: "Sort array using bubble sort",
                inputExample: "arr=[5,1,4,2,8]",
                outputExample: "[1,2,4,5,8]",
                constraints: [
                  "1<=len<=10^3",
                ],
                templates: {
                  python: "def bubble_sort(arr):\\n    n=len(arr)\\n    for i in range(n-1):\\n        for j in range(n-1-i):\\n            if arr[j]>arr[j+1]: arr[j],arr[j+1]=arr[j+1],arr[j]\\n    return arr\\n",
                  javascript: "function bubbleSort(arr){\\n    const n=arr.length;\\n    for(let i=0;i<n-1;i++)\\n        for(let j=0;j<n-1-i;j++)\\n            if(arr[j]>arr[j+1]) [arr[j],arr[j+1]]=[arr[j+1],arr[j]];\\n    return arr;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[5,1,4,2,8]",
                    expected: "[1,2,4,5,8]",
                  },
                  {
                    input: "arr=[1]",
                    expected: "[1]",
                  },
                  {
                    input: "arr=[2,1]",
                    expected: "[1,2]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("arr[j+1]")&&c.includes("arr[j]"),
              },
              {
                id: "dsa-sort-basic-04",
                title: "Merge Sort",
                desc: "Sort array using merge sort",
                inputExample: "arr=[38,27,43,3,9,82,10]",
                outputExample: "[3,9,10,27,38,43,82]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def merge_sort(arr):\\n    if len(arr)<=1: return arr\\n    m=len(arr)//2\\n    l=merge_sort(arr[:m]); r=merge_sort(arr[m:])\\n    res=[]; i=j=0\\n    while i<len(l) and j<len(r):\\n        if l[i]<r[j]: res.append(l[i]); i+=1\\n        else: res.append(r[j]); j+=1\\n    return res+l[i:]+r[j:]\\n",
                  javascript: "function mergeSort(arr){\\n    if(arr.length<=1) return arr;\\n    const m=Math.floor(arr.length/2);\\n    const l=mergeSort(arr.slice(0,m)),r=mergeSort(arr.slice(m));\\n    const res=[]; let i=0,j=0;\\n    while(i<l.length&&j<r.length){\\n        if(l[i]<r[j]) res.push(l[i++]);\\n        else res.push(r[j++]);\\n    }\\n    return res.concat(l.slice(i)).concat(r.slice(j));\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[38,27,43,3,9,82,10]",
                    expected: "[3,9,10,27,38,43,82]",
                  },
                  {
                    input: "arr=[1]",
                    expected: "[1]",
                  },
                  {
                    input: "arr=[4,3,2,1]",
                    expected: "[1,2,3,4]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("merge_sort")||c.includes("mergeSort"),
              },
              {
                id: "dsa-sort-basic-05",
                title: "Quick Sort",
                desc: "Sort using quicksort",
                inputExample: "arr=[10,7,8,9,1,5]",
                outputExample: "[1,5,7,8,9,10]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def quick_sort(arr):\\n    if len(arr)<=1: return arr\\n    p=arr[0]; l=[x for x in arr[1:] if x<=p]\\n    r=[x for x in arr[1:] if x>p]\\n    return quick_sort(l)+[p]+quick_sort(r)\\n",
                  javascript: "function quickSort(arr){\\n    if(arr.length<=1) return arr;\\n    const p=arr[0];\\n    const l=arr.slice(1).filter(x=>x<=p);\\n    const r=arr.slice(1).filter(x=>x>p);\\n    return [...quickSort(l),p,...quickSort(r)];\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[10,7,8,9,1,5]",
                    expected: "[1,5,7,8,9,10]",
                  },
                  {
                    input: "arr=[1]",
                    expected: "[1]",
                  },
                  {
                    input: "arr=[5,4,3,2,1]",
                    expected: "[1,2,3,4,5]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("quick_sort")||c.includes("quickSort"),
              },
              {
                id: "dsa-sort-basic-06",
                title: "Heap Sort",
                desc: "Sort using heap sort",
                inputExample: "arr=[4,10,3,5,1]",
                outputExample: "[1,3,4,5,10]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def heapify(arr,n,i):\\n    l=i*2+1; r=i*2+2; m=i\\n    if l<n and arr[l]>arr[m]: m=l\\n    if r<n and arr[r]>arr[m]: m=r\\n    if m!=i: arr[i],arr[m]=arr[m],arr[i]; heapify(arr,n,m)\\ndef heap_sort(arr):\\n    n=len(arr)\\n    for i in range(n//2-1,-1,-1): heapify(arr,n,i)\\n    for i in range(n-1,0,-1):\\n        arr[0],arr[i]=arr[i],arr[0]; heapify(arr,i,0)\\n    return arr\\n",
                  javascript: "function heapify(arr,n,i){\\n    let l=i*2+1,r=i*2+2,m=i;\\n    if(l<n&&arr[l]>arr[m]) m=l;\\n    if(r<n&&arr[r]>arr[m]) m=r;\\n    if(m!==i){[arr[i],arr[m]]=[arr[m],arr[i]];heapify(arr,n,m);}\\n}\\nfunction heapSort(arr){\\n    const n=arr.length;\\n    for(let i=Math.floor(n/2)-1;i>=0;i--) heapify(arr,n,i);\\n    for(let i=n-1;i>0;i--){[arr[0],arr[i]]=[arr[i],arr[0]];heapify(arr,i,0);}\\n    return arr;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[4,10,3,5,1]",
                    expected: "[1,3,4,5,10]",
                  },
                  {
                    input: "arr=[1]",
                    expected: "[1]",
                  },
                  {
                    input: "arr=[5,4,3,2,1]",
                    expected: "[1,2,3,4,5]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("heapify")&&c.includes("heapSort"),
              },
              {
                id: "dsa-sort-basic-07",
                title: "Counting Sort",
                desc: "Sort using counting sort",
                inputExample: "arr=[4,2,2,8,3,3,1]",
                outputExample: "[1,2,2,3,3,4,8]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def counting_sort(arr):\\n    if not arr: return arr\\n    mx=max(arr); cnt=[0]*(mx+1)\\n    for x in arr: cnt[x]+=1\\n    res=[]\\n    for i,c in enumerate(cnt): res.extend([i]*c)\\n    return res\\n",
                  javascript: "function countingSort(arr){\\n    if(!arr.length) return arr;\\n    const mx=Math.max(...arr); const cnt=new Array(mx+1).fill(0);\\n    for(const x of arr) cnt[x]++;\\n    const res=[];\\n    for(let i=0;i<cnt.length;i++) res.push(...new Array(cnt[i]).fill(i));\\n    return res;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[4,2,2,8,3,3,1]",
                    expected: "[1,2,2,3,3,4,8]",
                  },
                  {
                    input: "arr=[1]",
                    expected: "[1]",
                  },
                  {
                    input: "arr=[1,0,1]",
                    expected: "[0,1,1]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("cnt")&&c.includes("max"),
              },
              {
                id: "dsa-sort-basic-08",
                title: "Bucket Sort",
                desc: "Sort using bucket sort",
                inputExample: "arr=[0.42,0.32,0.23,0.52,0.25,0.47]",
                outputExample: "[0.23,0.25,0.32,0.42,0.47,0.52]",
                constraints: [
                  "1<=len<=10^3",
                ],
                templates: {
                  python: "def bucket_sort(arr):\\n    if not arr: return arr\\n    n=len(arr); b=[[] for _ in range(n)]\\n    for x in arr: b[int(x*n)].append(x)\\n    for i in range(n): b[i].sort()\\n    return sum(b,[])\\n",
                  javascript: "function bucketSort(arr){\\n    if(!arr.length) return arr;\\n    const n=arr.length; const b=Array.from({length:n},()=>[]);\\n    for(const x of arr) b[Math.floor(x*n)].push(x);\\n    for(let i=0;i<n;i++) b[i].sort((a,b)=>a-b);\\n    return b.flat();\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[0.42,0.32,0.23,0.52,0.25,0.47]",
                    expected: "[0.23,0.25,0.32,0.42,0.47,0.52]",
                  },
                  {
                    input: "arr=[0.1,0.9,0.5]",
                    expected: "[0.1,0.5,0.9]",
                  },
                  {
                    input: "arr=[0.5]",
                    expected: "[0.5]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("bucket")&&c.includes("sort"),
              },
              {
                id: "dsa-sort-basic-09",
                title: "Radix Sort",
                desc: "Sort using radix sort",
                inputExample: "arr=[170,45,75,90,802,24,2,66]",
                outputExample: "[2,24,45,66,75,90,170,802]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def radix_sort(arr):\\n    mx=max(arr); e=1\\n    while mx//e>0:\\n        cnt=[0]*10; out=[0]*len(arr)\\n        for x in arr: cnt[(x//e)%10]+=1\\n        for i in range(1,10): cnt[i]+=cnt[i-1]\\n        for x in reversed(arr):\\n            d=(x//e)%10; out[cnt[d]-1]=x; cnt[d]-=1\\n        arr=out; e*=10\\n    return arr\\n",
                  javascript: "function radixSort(arr){\\n    const mx=Math.max(...arr); let e=1;\\n    while(Math.floor(mx/e)>0){\\n        const cnt=new Array(10).fill(0),out=new Array(arr.length);\\n        for(const x of arr) cnt[Math.floor(x/e)%10]++;\\n        for(let i=1;i<10;i++) cnt[i]+=cnt[i-1];\\n        for(let i=arr.length-1;i>=0;i--){\\n            const d=Math.floor(arr[i]/e)%10;\\n            out[cnt[d]-1]=arr[i]; cnt[d]--;\\n        }\\n        arr=out; e*=10;\\n    }\\n    return arr;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[170,45,75,90,802,24,2,66]",
                    expected: "[2,24,45,66,75,90,170,802]",
                  },
                  {
                    input: "arr=[1]",
                    expected: "[1]",
                  },
                  {
                    input: "arr=[3,1,2]",
                    expected: "[1,2,3]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("radix")&&c.includes("sort"),
              },
              {
                id: "dsa-sort-basic-10",
                title: "Shell Sort",
                desc: "Sort using shell sort",
                inputExample: "arr=[23,29,15,19,31,7,9,5,2]",
                outputExample: "[2,5,7,9,15,19,23,29,31]",
                constraints: [
                  "1<=len<=10^3",
                ],
                templates: {
                  python: "def shell_sort(arr):\\n    n=len(arr); gap=n//2\\n    while gap>0:\\n        for i in range(gap,n):\\n            t=arr[i]; j=i\\n            while j>=gap and arr[j-gap]>t: arr[j]=arr[j-gap]; j-=gap\\n            arr[j]=t\\n        gap//=2\\n    return arr\\n",
                  javascript: "function shellSort(arr){\\n    let gap=Math.floor(arr.length/2);\\n    while(gap>0){\\n        for(let i=gap;i<arr.length;i++){\\n            const t=arr[i]; let j=i;\\n            while(j>=gap&&arr[j-gap]>t){arr[j]=arr[j-gap];j-=gap;}\\n            arr[j]=t;\\n        }\\n        gap=Math.floor(gap/2);\\n    }\\n    return arr;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[23,29,15,19,31,7,9,5,2]",
                    expected: "[2,5,7,9,15,19,23,29,31]",
                  },
                  {
                    input: "arr=[1]",
                    expected: "[1]",
                  },
                  {
                    input: "arr=[3,2,1]",
                    expected: "[1,2,3]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("gap")&&c.includes("sort"),
              },
            ],
          },
        ],
      },
      {
        id: "dsa-sort-advanced",
        title: "Advanced Sorting",
        order: 2,
        modules: [
          {
            id: "dsa-sort-advanced-mod-01",
            title: "Advanced Sorting Algorithms",
            order: 1,
            questions: [
              {
                id: "dsa-sort-advanced-01",
                title: "Sort by Frequency",
                desc: "Sort elements by frequency",
                inputExample: "arr=[4,5,6,5,4,3]",
                outputExample: "[4,4,5,5,6,3]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def sort_by_freq(arr):\\n    from collections import Counter\\n    c=Counter(arr); return sorted(arr,key=lambda x:(-c[x],x))\\n",
                  javascript: "function sortByFreq(arr){\\n    const c={}; for(const x of arr) c[x]=(c[x]||0)+1;\\n    return [...arr].sort((a,b)=>c[b]-c[a]||a-b);\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[4,5,6,5,4,3]",
                    expected: "[4,4,5,5,6,3]",
                  },
                  {
                    input: "arr=[1,1,2,2,2,3]",
                    expected: "[2,2,2,1,1,3]",
                  },
                  {
                    input: "arr=[1]",
                    expected: "[1]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("freq")||c.includes("Counter"),
              },
              {
                id: "dsa-sort-advanced-02",
                title: "Kth Largest Element",
                desc: "Find kth largest element",
                inputExample: "arr=[3,2,1,5,6,4],k=2",
                outputExample: "5",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def kth_largest(arr,k):\\n    arr.sort(reverse=True); return arr[k-1]\\n",
                  javascript: "function kthLargest(arr,k){\\n    return arr.sort((a,b)=>b-a)[k-1];\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[3,2,1,5,6,4],k=2",
                    expected: "5",
                  },
                  {
                    input: "arr=[1,2,3],k=3",
                    expected: "1",
                  },
                  {
                    input: "arr=[1],k=1",
                    expected: "1",
                  },
                ],
                verifyKeyword: (c)=>c.includes("sort")&&c.includes("k-1"),
              },
              {
                id: "dsa-sort-advanced-03",
                title: "Merge Overlapping Intervals",
                desc: "Merge overlapping intervals",
                inputExample: "intervals=[[1,3],[2,6],[8,10],[15,18]]",
                outputExample: "[[1,6],[8,10],[15,18]]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def merge_intervals(intervals):\\n    intervals.sort(key=lambda x:x[0]); res=[]\\n    for s,e in intervals:\\n        if res and s<=res[-1][1]: res[-1][1]=max(res[-1][1],e)\\n        else: res.append([s,e])\\n    return res\\n",
                  javascript: "function mergeIntervals(intervals){\\n    intervals.sort((a,b)=>a[0]-b[0]); const res=[];\\n    for(const [s,e] of intervals){\\n        if(res.length&&s<=res[res.length-1][1])\\n            res[res.length-1][1]=Math.max(res[res.length-1][1],e);\\n        else res.push([s,e]);\\n    }\\n    return res;\\n}\\n",
                },
                testCases: [
                  {
                    input: "intervals=[[1,3],[2,6],[8,10],[15,18]]",
                    expected: "[[1,6],[8,10],[15,18]]",
                  },
                  {
                    input: "intervals=[[1,4],[4,5]]",
                    expected: "[[1,5]]",
                  },
                  {
                    input: "intervals=[[1,2]]",
                    expected: "[[1,2]]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("res[-1][1]")||c.includes("res[res"),
              },
              {
                id: "dsa-sort-advanced-04",
                title: "Find All Duplicates in Array",
                desc: "Find all duplicates in array",
                inputExample: "arr=[4,3,2,7,8,2,3,1]",
                outputExample: "[2,3]",
                constraints: [
                  "1<=len<=10^5",
                ],
                templates: {
                  python: "def find_duplicates(arr):\\n    res=[]\\n    for x in arr:\\n        idx=abs(x)-1\\n        if arr[idx]<0: res.append(abs(x))\\n        else: arr[idx]=-arr[idx]\\n    return res\\n",
                  javascript: "function findDuplicates(arr){\\n    const res=[];\\n    for(const x of arr){\\n        const idx=Math.abs(x)-1;\\n        if(arr[idx]<0) res.push(Math.abs(x));\\n        else arr[idx]=-arr[idx];\\n    }\\n    return res;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[4,3,2,7,8,2,3,1]",
                    expected: "[2,3]",
                  },
                  {
                    input: "arr=[1,1,1]",
                    expected: "[1,1]",
                  },
                  {
                    input: "arr=[1,2,3]",
                    expected: "[]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("idx")&&c.includes("arr[idx]"),
              },
              {
                id: "dsa-sort-advanced-05",
                title: "Maximum Gap",
                desc: "Max diff between consecutive sorted elements",
                inputExample: "arr=[3,6,9,1]",
                outputExample: "3",
                constraints: [
                  "2<=len<=10^4",
                ],
                templates: {
                  python: "def max_gap(arr):\\n    if len(arr)<2: return 0\\n    arr.sort(); mg=0\\n    for i in range(1,len(arr)): mg=max(mg,arr[i]-arr[i-1])\\n    return mg\\n",
                  javascript: "function maxGap(arr){\\n    if(arr.length<2) return 0;\\n    arr.sort((a,b)=>a-b); let mg=0;\\n    for(let i=1;i<arr.length;i++) mg=Math.max(mg,arr[i]-arr[i-1]);\\n    return mg;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[3,6,9,1]",
                    expected: "3",
                  },
                  {
                    input: "arr=[1,1,1]",
                    expected: "0",
                  },
                  {
                    input: "arr=[1,100]",
                    expected: "99",
                  },
                ],
                verifyKeyword: (c)=>c.includes("mg")&&c.includes("diff"),
              },
              {
                id: "dsa-sort-advanced-06",
                title: "Wiggle Sort",
                desc: "Sort in wiggle order a<=b>=c<=d...",
                inputExample: "arr=[3,5,2,1,6,4]",
                outputExample: "[3,5,1,6,2,4]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def wiggle_sort(arr):\\n    for i in range(1,len(arr)):\\n        if i%2:\\n            if arr[i]<arr[i-1]: arr[i],arr[i-1]=arr[i-1],arr[i]\\n        else:\\n            if arr[i]>arr[i-1]: arr[i],arr[i-1]=arr[i-1],arr[i]\\n    return arr\\n",
                  javascript: "function wiggleSort(arr){\\n    for(let i=1;i<arr.length;i++){\\n        if(i%2){if(arr[i]<arr[i-1])[arr[i],arr[i-1]]=[arr[i-1],arr[i]];}\\n        else {if(arr[i]>arr[i-1])[arr[i],arr[i-1]]=[arr[i-1],arr[i]];}\\n    }\\n    return arr;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[3,5,2,1,6,4]",
                    expected: "[3,5,1,6,2,4]",
                  },
                  {
                    input: "arr=[1,2,3]",
                    expected: "[1,3,2]",
                  },
                  {
                    input: "arr=[1]",
                    expected: "[1]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("wiggle")||c.includes("i%2"),
              },
              {
                id: "dsa-sort-advanced-07",
                title: "Find Peak Element",
                desc: "Find any peak in array",
                inputExample: "arr=[1,2,3,1]",
                outputExample: "2",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def find_peak(arr):\\n    l,r=0,len(arr)-1\\n    while l<r:\\n        m=(l+r)//2\\n        if arr[m]>arr[m+1]: r=m\\n        else: l=m+1\\n    return l\\n",
                  javascript: "function findPeak(arr){\\n    let l=0,r=arr.length-1;\\n    while(l<r){\\n        const m=Math.floor((l+r)/2);\\n        if(arr[m]>arr[m+1]) r=m;\\n        else l=m+1;\\n    }\\n    return l;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[1,2,3,1]",
                    expected: "2",
                  },
                  {
                    input: "arr=[1,2,1,3,5,6,4]",
                    expected: "5",
                  },
                  {
                    input: "arr=[1]",
                    expected: "0",
                  },
                ],
                verifyKeyword: (c)=>c.includes("arr[m]>arr[m+1]"),
              },
              {
                id: "dsa-sort-advanced-08",
                title: "Insert Interval",
                desc: "Insert interval into sorted non-overlapping",
                inputExample: "intervals=[[1,3],[6,9]],new=[2,5]",
                outputExample: "[[1,5],[6,9]]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def insert_interval(intervals,new):\\n    res=[]; i=0; n=len(intervals)\\n    while i<n and intervals[i][1]<new[0]: res.append(intervals[i]); i+=1\\n    while i<n and intervals[i][0]<=new[1]:\\n        new[0]=min(new[0],intervals[i][0])\\n        new[1]=max(new[1],intervals[i][1]); i+=1\\n    res.append(new)\\n    while i<n: res.append(intervals[i]); i+=1\\n    return res\\n",
                  javascript: "function insertInterval(intervals,newI){\\n    const res=[]; let i=0;\\n    while(i<intervals.length&&intervals[i][1]<newI[0]) res.push(intervals[i++]);\\n    while(i<intervals.length&&intervals[i][0]<=newI[1]){\\n        newI[0]=Math.min(newI[0],intervals[i][0]);\\n        newI[1]=Math.max(newI[1],intervals[i][1]); i++;\\n    }\\n    res.push(newI);\\n    while(i<intervals.length) res.push(intervals[i++]);\\n    return res;\\n}\\n",
                },
                testCases: [
                  {
                    input: "intervals=[[1,3],[6,9]],new=[2,5]",
                    expected: "[[1,5],[6,9]]",
                  },
                  {
                    input: "intervals=[[1,5]],new=[2,3]",
                    expected: "[[1,5]]",
                  },
                  {
                    input: "intervals=[],new=[5,7]",
                    expected: "[[5,7]]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("new[0]")||c.includes("newI[0]"),
              },
              {
                id: "dsa-sort-advanced-09",
                title: "Non-Overlapping Intervals",
                desc: "Min removals to make intervals non-overlapping",
                inputExample: "intervals=[[1,2],[2,3],[3,4],[1,3]]",
                outputExample: "1",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def erase_overlaps(intervals):\\n    intervals.sort(key=lambda x:x[1]); end=float(\"-inf\"); cnt=0\\n    for s,e in intervals:\\n        if s>=end: end=e\\n        else: cnt+=1\\n    return cnt\\n",
                  javascript: "function eraseOverlaps(intervals){\\n    intervals.sort((a,b)=>a[1]-b[1]); let end=-Infinity,cnt=0;\\n    for(const [s,e] of intervals){\\n        if(s>=end) end=e;\\n        else cnt++;\\n    }\\n    return cnt;\\n}\\n",
                },
                testCases: [
                  {
                    input: "intervals=[[1,2],[2,3],[3,4],[1,3]]",
                    expected: "1",
                  },
                  {
                    input: "intervals=[[1,2],[1,2],[1,2]]",
                    expected: "2",
                  },
                  {
                    input: "intervals=[[1,2]]",
                    expected: "0",
                  },
                ],
                verifyKeyword: (c)=>c.includes("sort")&&c.includes("end"),
              },
              {
                id: "dsa-sort-advanced-10",
                title: "Meeting Rooms II",
                desc: "Min meeting rooms required",
                inputExample: "intervals=[[0,30],[5,10],[15,20]]",
                outputExample: "2",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def min_rooms(intervals):\\n    starts=sorted(i[0] for i in intervals)\\n    ends=sorted(i[1] for i in intervals)\\n    s=e=0; cnt=0; mx=0\\n    while s<len(intervals):\\n        if starts[s]<ends[e]: cnt+=1; s+=1; mx=max(mx,cnt)\\n        else: cnt-=1; e+=1\\n    return mx\\n",
                  javascript: "function minRooms(intervals){\\n    const starts=intervals.map(i=>i[0]).sort((a,b)=>a-b);\\n    const ends=intervals.map(i=>i[1]).sort((a,b)=>a-b);\\n    let s=0,e=0,cnt=0,mx=0;\\n    while(s<intervals.length){\\n        if(starts[s]<ends[e]){cnt++;s++;mx=Math.max(mx,cnt);}\\n        else{cnt--;e++;}\\n    }\\n    return mx;\\n}\\n",
                },
                testCases: [
                  {
                    input: "intervals=[[0,30],[5,10],[15,20]]",
                    expected: "2",
                  },
                  {
                    input: "intervals=[[7,10],[2,4]]",
                    expected: "1",
                  },
                  {
                    input: "intervals=[[1,5],[2,6],[3,7]]",
                    expected: "3",
                  },
                ],
                verifyKeyword: (c)=>c.includes("starts")&&c.includes("ends"),
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "dsa-searching",
    title: "Searching & Recursion",
    icon: "🔍",
    description: "Master binary search variants and recursive problem-solving.",
    order: 5,
    topics: [
      {
        id: "dsa-search-binary",
        title: "Binary Search",
        order: 1,
        modules: [
          {
            id: "dsa-search-binary-mod-01",
            title: "Binary Search Basics",
            order: 1,
            questions: [
              {
                id: "dsa-search-binary-01",
                title: "Binary Search (Classic)",
                desc: "Find target in sorted array",
                inputExample: "arr=[-1,0,3,5,9,12],target=9",
                outputExample: "4",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def binary_search(arr,target):\\n    l,r=0,len(arr)-1\\n    while l<=r:\\n        m=(l+r)//2\\n        if arr[m]==target: return m\\n        elif arr[m]<target: l=m+1\\n        else: r=m-1\\n    return -1\\n",
                  javascript: "function binarySearch(arr,target){\\n    let l=0,r=arr.length-1;\\n    while(l<=r){\\n        const m=Math.floor((l+r)/2);\\n        if(arr[m]===target) return m;\\n        if(arr[m]<target) l=m+1;\\n        else r=m-1;\\n    }\\n    return -1;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[-1,0,3,5,9,12],target=9",
                    expected: "4",
                  },
                  {
                    input: "arr=[-1,0,3,5,9,12],target=2",
                    expected: "-1",
                  },
                  {
                    input: "arr=[1],target=1",
                    expected: "0",
                  },
                ],
                verifyKeyword: (c)=>c.includes("l<=r")||c.includes("l<m"),
              },
              {
                id: "dsa-search-binary-02",
                title: "First Bad Version",
                desc: "Find first bad version",
                inputExample: "n=5,bad=4",
                outputExample: "4",
                constraints: [
                  "1<=n<=2^31-1",
                ],
                templates: {
                  python: "def first_bad(n,isBad):\\n    l,r=1,n\\n    while l<r:\\n        m=(l+r)//2\\n        if isBad(m): r=m\\n        else: l=m+1\\n    return l\\n",
                  javascript: "function firstBad(n,isBad){\\n    let l=1,r=n;\\n    while(l<r){\\n        const m=Math.floor((l+r)/2);\\n        if(isBad(m)) r=m;\\n        else l=m+1;\\n    }\\n    return l;\\n}\\n",
                },
                testCases: [
                  {
                    input: "n=5,bad=4",
                    expected: "4",
                  },
                  {
                    input: "n=1,bad=1",
                    expected: "1",
                  },
                  {
                    input: "n=10,bad=1",
                    expected: "1",
                  },
                ],
                verifyKeyword: (c)=>c.includes("isBad")||c.includes("is_bad"),
              },
              {
                id: "dsa-search-binary-03",
                title: "Search Insert Position",
                desc: "Find insert index for target",
                inputExample: "arr=[1,3,5,6],target=5",
                outputExample: "2",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def search_insert(arr,target):\\n    l,r=0,len(arr)\\n    while l<r:\\n        m=(l+r)//2\\n        if arr[m]>=target: r=m\\n        else: l=m+1\\n    return l\\n",
                  javascript: "function searchInsert(arr,target){\\n    let l=0,r=arr.length;\\n    while(l<r){\\n        const m=Math.floor((l+r)/2);\\n        if(arr[m]>=target) r=m;\\n        else l=m+1;\\n    }\\n    return l;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[1,3,5,6],target=5",
                    expected: "2",
                  },
                  {
                    input: "arr=[1,3,5,6],target=2",
                    expected: "1",
                  },
                  {
                    input: "arr=[1],target=0",
                    expected: "0",
                  },
                ],
                verifyKeyword: (c)=>c.includes("arr[m]>=target"),
              },
              {
                id: "dsa-search-binary-04",
                title: "Find First and Last Position",
                desc: "Find start and end of target",
                inputExample: "arr=[5,7,7,8,8,10],target=8",
                outputExample: "[3,4]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def search_range(arr,target):\\n    def find(l,r,left):\\n        while l<r:\\n            m=(l+r)//2\\n            if arr[m]>target or (left and arr[m]==target): r=m\\n            else: l=m+1\\n        return l\\n    l=find(0,len(arr),True)\\n    if l==len(arr) or arr[l]!=target: return [-1,-1]\\n    return [l,find(l,len(arr),False)-1]\\n",
                  javascript: "function searchRange(arr,target){\\n    function find(l,r,left){\\n        while(l<r){\\n            const m=Math.floor((l+r)/2);\\n            if(arr[m]>target||(left&&arr[m]===target)) r=m;\\n            else l=m+1;\\n        }\\n        return l;\\n    }\\n    const l=find(0,arr.length,true);\\n    if(l===arr.length||arr[l]!==target) return[-1,-1];\\n    return[l,find(l,arr.length,false)-1];\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[5,7,7,8,8,10],target=8",
                    expected: "[3,4]",
                  },
                  {
                    input: "arr=[],target=0",
                    expected: "[-1,-1]",
                  },
                  {
                    input: "arr=[1],target=1",
                    expected: "[0,0]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("find(")&&c.includes("left"),
              },
              {
                id: "dsa-search-binary-05",
                title: "Search in Rotated Sorted Array",
                desc: "Search in rotated array",
                inputExample: "arr=[4,5,6,7,0,1,2],target=0",
                outputExample: "4",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def search_rotated(arr,target):\\n    l,r=0,len(arr)-1\\n    while l<=r:\\n        m=(l+r)//2\\n        if arr[m]==target: return m\\n        if arr[l]<=arr[m]:\\n            if arr[l]<=target<arr[m]: r=m-1\\n            else: l=m+1\\n        else:\\n            if arr[m]<target<=arr[r]: l=m+1\\n            else: r=m-1\\n    return -1\\n",
                  javascript: "function searchRotated(arr,target){\\n    let l=0,r=arr.length-1;\\n    while(l<=r){\\n        const m=Math.floor((l+r)/2);\\n        if(arr[m]===target) return m;\\n        if(arr[l]<=arr[m]){\\n            if(arr[l]<=target&&target<arr[m]) r=m-1;\\n            else l=m+1;\\n        } else {\\n            if(arr[m]<target&&target<=arr[r]) l=m+1;\\n            else r=m-1;\\n        }\\n    }\\n    return -1;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[4,5,6,7,0,1,2],target=0",
                    expected: "4",
                  },
                  {
                    input: "arr=[1],target=0",
                    expected: "-1",
                  },
                  {
                    input: "arr=[3,1],target=1",
                    expected: "1",
                  },
                ],
                verifyKeyword: (c)=>c.includes("arr[l]<=arr[m]"),
              },
              {
                id: "dsa-search-binary-06",
                title: "Find Minimum in Rotated Array",
                desc: "Find min in rotated sorted array",
                inputExample: "arr=[3,4,5,1,2]",
                outputExample: "1",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def find_min(arr):\\n    l,r=0,len(arr)-1\\n    while l<r:\\n        m=(l+r)//2\\n        if arr[m]>arr[r]: l=m+1\\n        else: r=m\\n    return arr[l]\\n",
                  javascript: "function findMin(arr){\\n    let l=0,r=arr.length-1;\\n    while(l<r){\\n        const m=Math.floor((l+r)/2);\\n        if(arr[m]>arr[r]) l=m+1;\\n        else r=m;\\n    }\\n    return arr[l];\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[3,4,5,1,2]",
                    expected: "1",
                  },
                  {
                    input: "arr=[11,13,15,17]",
                    expected: "11",
                  },
                  {
                    input: "arr=[1]",
                    expected: "1",
                  },
                ],
                verifyKeyword: (c)=>c.includes("arr[m]>arr[r]"),
              },
              {
                id: "dsa-search-binary-07",
                title: "Search in 2D Matrix",
                desc: "Search in row/col sorted matrix",
                inputExample: "matrix=[[1,3,5],[10,11,16],[23,30,34]],target=3",
                outputExample: "true",
                constraints: [
                  "1<=m,n<=100",
                ],
                templates: {
                  python: "def search_matrix(matrix,target):\\n    if not matrix: return False\\n    m,n=len(matrix),len(matrix[0]); r,c=0,n-1\\n    while r<m and c>=0:\\n        if matrix[r][c]==target: return True\\n        elif matrix[r][c]<target: r+=1\\n        else: c-=1\\n    return False\\n",
                  javascript: "function searchMatrix(matrix,target){\\n    if(!matrix.length) return false;\\n    let r=0,c=matrix[0].length-1;\\n    while(r<matrix.length&&c>=0){\\n        if(matrix[r][c]===target) return true;\\n        if(matrix[r][c]<target) r++;\\n        else c--;\\n    }\\n    return false;\\n}\\n",
                },
                testCases: [
                  {
                    input: "matrix=[[1,3,5],[10,11,16],[23,30,34]],target=3",
                    expected: "true",
                  },
                  {
                    input: "matrix=[[1,3,5],[10,11,16],[23,30,34]],target=13",
                    expected: "false",
                  },
                  {
                    input: "matrix=[[1]],target=1",
                    expected: "true",
                  },
                ],
                verifyKeyword: (c)=>c.includes("matrix[r][c]"),
              },
              {
                id: "dsa-search-binary-08",
                title: "Search in 2D Matrix II",
                desc: "Search in 2D sorted matrix (whole)",
                inputExample: "matrix=[[1,4,7,11],[2,5,8,12],[3,6,9,16]],target=5",
                outputExample: "true",
                constraints: [
                  "1<=m,n<=100",
                ],
                templates: {
                  python: "def search_matrix2(matrix,target):\\n    if not matrix: return False\\n    m,n=len(matrix),len(matrix[0]); r,c=m-1,0\\n    while r>=0 and c<n:\\n        if matrix[r][c]==target: return True\\n        elif matrix[r][c]<target: c+=1\\n        else: r-=1\\n    return False\\n",
                  javascript: "function searchMatrix2(matrix,target){\\n    if(!matrix.length) return false;\\n    let r=matrix.length-1,c=0;\\n    while(r>=0&&c<matrix[0].length){\\n        if(matrix[r][c]===target) return true;\\n        if(matrix[r][c]<target) c++;\\n        else r--;\\n    }\\n    return false;\\n}\\n",
                },
                testCases: [
                  {
                    input: "matrix=[[1,4,7,11],[2,5,8,12],[3,6,9,16]],target=5",
                    expected: "true",
                  },
                  {
                    input: "matrix=[[1,4],[2,5]],target=0",
                    expected: "false",
                  },
                  {
                    input: "matrix=[[1]],target=1",
                    expected: "true",
                  },
                ],
                verifyKeyword: (c)=>c.includes("r--")&&c.includes("c++"),
              },
              {
                id: "dsa-search-binary-09",
                title: "Find Peak Element (BS)",
                desc: "Find peak using binary search",
                inputExample: "arr=[1,2,1,3,5,6,4]",
                outputExample: "5",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def find_peak_bs(arr):\\n    l,r=0,len(arr)-1\\n    while l<r:\\n        m=(l+r)//2\\n        if arr[m]>arr[m+1]: r=m\\n        else: l=m+1\\n    return l\\n",
                  javascript: "function findPeakBs(arr){\\n    let l=0,r=arr.length-1;\\n    while(l<r){\\n        const m=Math.floor((l+r)/2);\\n        if(arr[m]>arr[m+1]) r=m;\\n        else l=m+1;\\n    }\\n    return l;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[1,2,1,3,5,6,4]",
                    expected: "5",
                  },
                  {
                    input: "arr=[1,2,3,1]",
                    expected: "2",
                  },
                  {
                    input: "arr=[1]",
                    expected: "0",
                  },
                ],
                verifyKeyword: (c)=>c.includes("arr[m]>arr[m+1]"),
              },
              {
                id: "dsa-search-binary-10",
                title: "Kth Smallest in Matrix",
                desc: "Kth smallest in sorted matrix",
                inputExample: "matrix=[[1,5,9],[10,11,13],[12,13,15]],k=8",
                outputExample: "13",
                constraints: [
                  "1<=n<=100",
                ],
                templates: {
                  python: "def kth_smallest(matrix,k):\\n    n=len(matrix); l,r=matrix[0][0],matrix[n-1][n-1]\\n    while l<r:\\n        m=(l+r)//2; cnt=0\\n        for i in range(n):\\n            j=n-1\\n            while j>=0 and matrix[i][j]>m: j-=1\\n            cnt+=j+1\\n        if cnt<k: l=m+1\\n        else: r=m\\n    return l\\n",
                  javascript: "function kthSmallest(matrix,k){\\n    const n=matrix.length; let l=matrix[0][0],r=matrix[n-1][n-1];\\n    while(l<r){\\n        const m=Math.floor((l+r)/2); let cnt=0;\\n        for(let i=0;i<n;i++){\\n            let j=n-1;\\n            while(j>=0&&matrix[i][j]>m) j--;\\n            cnt+=j+1;\\n        }\\n        if(cnt<k) l=m+1;\\n        else r=m;\\n    }\\n    return l;\\n}\\n",
                },
                testCases: [
                  {
                    input: "matrix=[[1,5,9],[10,11,13],[12,13,15]],k=8",
                    expected: "13",
                  },
                  {
                    input: "matrix=[[1]],k=1",
                    expected: "1",
                  },
                  {
                    input: "matrix=[[1,2],[3,4]],k=2",
                    expected: "2",
                  },
                ],
                verifyKeyword: (c)=>c.includes("matrix[i][j]>"),
              },
            ],
          },
          {
            id: "dsa-search-binary-mod-02",
            title: "Advanced Binary Search",
            order: 2,
            questions: [
              {
                id: "dsa-search-binary-11",
                title: "Find K Closest Elements",
                desc: "Find k closest elements to x",
                inputExample: "arr=[1,2,3,4,5],k=4,x=3",
                outputExample: "[1,2,3,4]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def find_closest(arr,k,x):\\n    l,r=0,len(arr)-k\\n    while l<r:\\n        m=(l+r)//2\\n        if x-arr[m]<=arr[m+k]-x: r=m\\n        else: l=m+1\\n    return arr[l:l+k]\\n",
                  javascript: "function findClosest(arr,k,x){\\n    let l=0,r=arr.length-k;\\n    while(l<r){\\n        const m=Math.floor((l+r)/2);\\n        if(x-arr[m]<=arr[m+k]-x) r=m;\\n        else l=m+1;\\n    }\\n    return arr.slice(l,l+k);\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[1,2,3,4,5],k=4,x=3",
                    expected: "[1,2,3,4]",
                  },
                  {
                    input: "arr=[1,2,3,4,5],k=2,x=3",
                    expected: "[2,3]",
                  },
                  {
                    input: "arr=[1,2],k=2,x=3",
                    expected: "[1,2]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("arr[m+k]"),
              },
              {
                id: "dsa-search-binary-12",
                title: "Find Right Interval",
                desc: "Find right interval for each",
                inputExample: "intervals=[[1,2]]",
                outputExample: "[-1]",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def find_right_interval(intervals):\\n    starts=sorted([(s,i) for i,[s,_] in enumerate(intervals)])\\n    res=[]\\n    for _,e in intervals:\\n        l,r=0,len(starts)-1; idx=-1\\n        while l<=r:\\n            m=(l+r)//2\\n            if starts[m][0]>=e: idx=starts[m][1]; r=m-1\\n            else: l=m+1\\n        res.append(idx)\\n    return res\\n",
                  javascript: "function findRightInterval(intervals){\\n    const starts=intervals.map(([s,i],idx)=>[s,idx]).sort((a,b)=>a[0]-b[0]);\\n    return intervals.map(([_,e]) => {\\n        let l=0,r=starts.length-1,idx=-1;\\n        while(l<=r){\\n            const m=Math.floor((l+r)/2);\\n            if(starts[m][0]>=e){idx=starts[m][1];r=m-1;}\\n            else l=m+1;\\n        }\\n        return idx;\\n    });\\n}\\n",
                },
                testCases: [
                  {
                    input: "intervals=[[1,2]]",
                    expected: "[-1]",
                  },
                  {
                    input: "intervals=[[3,4],[2,3],[1,2]]",
                    expected: "[-1,0,1]",
                  },
                  {
                    input: "intervals=[[1,4],[2,3],[3,4]]",
                    expected: "[-1,-1,-1]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("starts")&&c.includes("bisect"),
              },
              {
                id: "dsa-search-binary-13",
                title: "Split Array Largest Sum",
                desc: "Minimize largest sum of k subarrays",
                inputExample: "arr=[7,2,5,10,8],k=2",
                outputExample: "18",
                constraints: [
                  "1<=len<=10^3",
                ],
                templates: {
                  python: "def split_array(arr,k):\\n    def ok(s):\\n        cnt=1; cur=0\\n        for x in arr:\\n            if cur+x>s: cnt+=1; cur=x\\n            else: cur+=x\\n        return cnt<=k\\n    l,r=max(arr),sum(arr)\\n    while l<r:\\n        m=(l+r)//2\\n        if ok(m): r=m\\n        else: l=m+1\\n    return l\\n",
                  javascript: "function splitArray(arr,k){\\n    function ok(s){\\n        let cnt=1,cur=0;\\n        for(const x of arr){\\n            if(cur+x>s){cnt++;cur=x;}\\n            else cur+=x;\\n        }\\n        return cnt<=k;\\n    }\\n    let l=Math.max(...arr),r=arr.reduce((a,b)=>a+b,0);\\n    while(l<r){\\n        const m=Math.floor((l+r)/2);\\n        if(ok(m)) r=m;\\n        else l=m+1;\\n    }\\n    return l;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[7,2,5,10,8],k=2",
                    expected: "18",
                  },
                  {
                    input: "arr=[1,2,3,4,5],k=2",
                    expected: "9",
                  },
                  {
                    input: "arr=[1,4,4],k=3",
                    expected: "4",
                  },
                ],
                verifyKeyword: (c)=>c.includes("ok(")&&c.includes("cnt<=k"),
              },
              {
                id: "dsa-search-binary-14",
                title: "Time Based Key-Value",
                desc: "Time map get/put with timestamps",
                inputExample: "ops=[\"TimeMap\",\"set\",\"get\",\"get\",\"set\",\"get\"]",
                outputExample: "[null,null,\"bar\",\"bar\",null,\"bar2\"]",
                constraints: [
                  "Ops<=10^4",
                ],
                templates: {
                  python: "from collections import defaultdict\\nclass TimeMap:\\n    def __init__(self): self.m=defaultdict(list)\\n    def set(self,k,v,t): self.m[k].append((t,v))\\n    def get(self,k,t):\\n        if k not in self.m: return \"\"\\n        arr=self.m[k]; l,r=0,len(arr)-1; res=\"\"\\n        while l<=r:\\n            m=(l+r)//2\\n            if arr[m][0]<=t: res=arr[m][1]; l=m+1\\n            else: r=m-1\\n        return res\\n",
                  javascript: "class TimeMap{\\n    constructor(){this.m={};}\\n    set(k,v,t){if(!this.m[k])this.m[k]=[];this.m[k].push([t,v]);}\\n    get(k,t){\\n        if(!this.m[k]) return \"\";\\n        const arr=this.m[k]; let l=0,r=arr.length-1,res=\"\";\\n        while(l<=r){\\n            const m=Math.floor((l+r)/2);\\n            if(arr[m][0]<=t){res=arr[m][1];l=m+1;}\\n            else r=m-1;\\n        }\\n        return res;\\n    }\\n}\\n",
                },
                testCases: [
                  {
                    input: "set(\"foo\",\"bar\",1),get(\"foo\",1),get(\"foo\",3)",
                    expected: "[\"bar\",\"bar\"]",
                  },
                  {
                    input: "set(\"a\",\"v1\",1),set(\"a\",\"v2\",2),get(\"a\",1)",
                    expected: "\"v1\"",
                  },
                ],
                verifyKeyword: (c)=>c.includes("TimeMap")&&c.includes("store"),
              },
              {
                id: "dsa-search-binary-15",
                title: "Find Minimum in 2D Matrix",
                desc: "Find min in sorted 2D matrix",
                inputExample: "matrix=[[1,3,5,7],[10,11,16,20],[23,30,34,60]]",
                outputExample: "1",
                constraints: [
                  "1<=m,n<=100",
                ],
                templates: {
                  python: "def find_min2d(matrix):\\n    if not matrix: return None\\n    return matrix[0][0]\\n",
                  javascript: "function findMin2d(matrix){\\n    if(!matrix.length) return null;\\n    return matrix[0][0];\\n}\\n",
                },
                testCases: [
                  {
                    input: "matrix=[[1,3,5],[10,11,16]]",
                    expected: "1",
                  },
                  {
                    input: "matrix=[[1]]",
                    expected: "1",
                  },
                ],
                verifyKeyword: (c)=>c.includes("matrix[0][0]"),
              },
              {
                id: "dsa-search-binary-16",
                title: "Find Kth Positive Missing",
                desc: "Find kth missing positive integer",
                inputExample: "arr=[2,3,4,7,11],k=5",
                outputExample: "9",
                constraints: [
                  "1<=len<=10^3",
                ],
                templates: {
                  python: "def find_kth_missing(arr,k):\\n    l,r=0,len(arr)\\n    while l<r:\\n        m=(l+r)//2\\n        if arr[m]-m-1<k: l=m+1\\n        else: r=m\\n    return l+k\\n",
                  javascript: "function findKthMissing(arr,k){\\n    let l=0,r=arr.length;\\n    while(l<r){\\n        const m=Math.floor((l+r)/2);\\n        if(arr[m]-m-1<k) l=m+1;\\n        else r=m;\\n    }\\n    return l+k;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[2,3,4,7,11],k=5",
                    expected: "9",
                  },
                  {
                    input: "arr=[1,2,3],k=2",
                    expected: "5",
                  },
                  {
                    input: "arr=[],k=1",
                    expected: "1",
                  },
                ],
                verifyKeyword: (c)=>c.includes("arr[m]-m-1"),
              },
              {
                id: "dsa-search-binary-17",
                title: "Find Smallest letter",
                desc: "Find smallest letter greater than target",
                inputExample: "letters=[\"c\",\"f\",\"j\"],target=\"a\"",
                outputExample: "\"c\"",
                constraints: [
                  "2<=len<=10^4",
                ],
                templates: {
                  python: "def next_greatest_letter(letters,target):\\n    l,r=0,len(letters)\\n    while l<r:\\n        m=(l+r)//2\\n        if letters[m]<=target: l=m+1\\n        else: r=m\\n    return letters[l%len(letters)]\\n",
                  javascript: "function nextGreatestLetter(letters,target){\\n    let l=0,r=letters.length;\\n    while(l<r){\\n        const m=Math.floor((l+r)/2);\\n        if(letters[m]<=target) l=m+1;\\n        else r=m;\\n    }\\n    return letters[l%letters.length];\\n}\\n",
                },
                testCases: [
                  {
                    input: "letters=[\"c\",\"f\",\"j\"],target=\"a\"",
                    expected: "\"c\"",
                  },
                  {
                    input: "letters=[\"c\",\"f\",\"j\"],target=\"c\"",
                    expected: "\"f\"",
                  },
                  {
                    input: "letters=[\"x\",\"y\"],target=\"z\"",
                    expected: "\"x\"",
                  },
                ],
                verifyKeyword: (c)=>c.includes("letters[m]")&&c.includes("target"),
              },
              {
                id: "dsa-search-binary-18",
                title: "Single Element in Sorted",
                desc: "Find single element in sorted array",
                inputExample: "arr=[1,1,2,3,3,4,4,8,8]",
                outputExample: "2",
                constraints: [
                  "1<=len<=10^5",
                ],
                templates: {
                  python: "def single_non_duplicate(arr):\\n    l,r=0,len(arr)-1\\n    while l<r:\\n        m=(l+r)//2\\n        if m%2==1: m-=1\\n        if arr[m]==arr[m+1]: l=m+2\\n        else: r=m\\n    return arr[l]\\n",
                  javascript: "function singleNonDuplicate(arr){\\n    let l=0,r=arr.length-1;\\n    while(l<r){\\n        let m=Math.floor((l+r)/2);\\n        if(m%2) m--;\\n        if(arr[m]===arr[m+1]) l=m+2;\\n        else r=m;\\n    }\\n    return arr[l];\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[1,1,2,3,3,4,4,8,8]",
                    expected: "2",
                  },
                  {
                    input: "arr=[1,1,2]",
                    expected: "2",
                  },
                  {
                    input: "arr=[1]",
                    expected: "1",
                  },
                ],
                verifyKeyword: (c)=>c.includes("m%2")&&c.includes("arr[m]===arr[m+1]"),
              },
              {
                id: "dsa-search-binary-19",
                title: "Find Duplicate Number",
                desc: "Find duplicate in array (BS)",
                inputExample: "arr=[1,3,4,2,2]",
                outputExample: "2",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def find_duplicate(arr):\\n    l,r=1,len(arr)-1\\n    while l<r:\\n        m=(l+r)//2; cnt=sum(1 for x in arr if x<=m)\\n        if cnt>m: r=m\\n        else: l=m+1\\n    return l\\n",
                  javascript: "function findDuplicate(arr){\\n    let l=1,r=arr.length-1;\\n    while(l<r){\\n        const m=Math.floor((l+r)/2);\\n        const cnt=arr.filter(x=>x<=m).length;\\n        if(cnt>m) r=m;\\n        else l=m+1;\\n    }\\n    return l;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[1,3,4,2,2]",
                    expected: "2",
                  },
                  {
                    input: "arr=[3,1,3,4,2]",
                    expected: "3",
                  },
                  {
                    input: "arr=[1,1]",
                    expected: "1",
                  },
                ],
                verifyKeyword: (c)=>c.includes("cnt>")&&c.includes("filter"),
              },
              {
                id: "dsa-search-binary-20",
                title: "Find H-Index II",
                desc: "H-Index in sorted citations",
                inputExample: "citations=[0,1,3,5,6]",
                outputExample: "3",
                constraints: [
                  "1<=len<=10^4",
                ],
                templates: {
                  python: "def h_index(citations):\\n    n=len(citations); l,r=0,n-1\\n    while l<=r:\\n        m=(l+r)//2\\n        if citations[m]>=n-m: r=m-1\\n        else: l=m+1\\n    return n-l\\n",
                  javascript: "function hIndex(citations){\\n    const n=citations.length; let l=0,r=n-1;\\n    while(l<=r){\\n        const m=Math.floor((l+r)/2);\\n        if(citations[m]>=n-m) r=m-1;\\n        else l=m+1;\\n    }\\n    return n-l;\\n}\\n",
                },
                testCases: [
                  {
                    input: "citations=[0,1,3,5,6]",
                    expected: "3",
                  },
                  {
                    input: "citations=[1,2,100]",
                    expected: "2",
                  },
                  {
                    input: "citations=[0]",
                    expected: "0",
                  },
                ],
                verifyKeyword: (c)=>c.includes("citations[m]>=n-m"),
              },
            ],
          },
        ],
      },
      {
        id: "dsa-search-recursion",
        title: "Recursion",
        order: 2,
        modules: [
          {
            id: "dsa-search-recursion-mod-01",
            title: "Recursion Problems",
            order: 1,
            questions: [
              {
                id: "dsa-search-recursion-01",
                title: "Fibonacci (Recursion)",
                desc: "Compute nth Fibonacci number",
                inputExample: "n=6",
                outputExample: "8",
                constraints: [
                  "0<=n<=30",
                ],
                templates: {
                  python: "def fib(n):\\n    if n<=1: return n\\n    return fib(n-1)+fib(n-2)\\n",
                  javascript: "function fib(n){\\n    if(n<=1) return n;\\n    return fib(n-1)+fib(n-2);\\n}\\n",
                },
                testCases: [
                  {
                    input: "n=6",
                    expected: "8",
                  },
                  {
                    input: "n=0",
                    expected: "0",
                  },
                  {
                    input: "n=1",
                    expected: "1",
                  },
                ],
                verifyKeyword: (c)=>c.includes("fib(")&&c.includes("fib(")&&c.includes("return"),
              },
              {
                id: "dsa-search-recursion-02",
                title: "Factorial (Recursion)",
                desc: "Compute factorial of n",
                inputExample: "n=5",
                outputExample: "120",
                constraints: [
                  "0<=n<=20",
                ],
                templates: {
                  python: "def fact(n):\\n    if n<=1: return 1\\n    return n*fact(n-1)\\n",
                  javascript: "function fact(n){\\n    if(n<=1) return 1;\\n    return n*fact(n-1);\\n}\\n",
                },
                testCases: [
                  {
                    input: "n=5",
                    expected: "120",
                  },
                  {
                    input: "n=0",
                    expected: "1",
                  },
                  {
                    input: "n=1",
                    expected: "1",
                  },
                ],
                verifyKeyword: (c)=>c.includes("fact(")&&c.includes("return"),
              },
              {
                id: "dsa-search-recursion-03",
                title: "Tower of Hanoi",
                desc: "Solve tower of Hanoi",
                inputExample: "n=3",
                outputExample: "[\"A->C\",\"A->B\",\"C->B\",\"A->C\",\"B->A\",\"B->C\",\"A->C\"]",
                constraints: [
                  "1<=n<=10",
                ],
                templates: {
                  python: "def hanoi(n,a,b,c):\\n    if n==1: print(f\"{a}->{c}\"); return\\n    hanoi(n-1,a,c,b); print(f\"{a}->{c}\"); hanoi(n-1,b,a,c)\\n",
                  javascript: "function hanoi(n,a,b,c,moves=[]){\\n    if(n===1){moves.push(`${a}->${c}`);return moves;}\\n    hanoi(n-1,a,c,b,moves); moves.push(`${a}->${c}`); hanoi(n-1,b,a,c,moves);\\n    return moves;\\n}\\n",
                },
                testCases: [
                  {
                    input: "n=3",
                    expected: "[\"A->C\",\"A->B\",\"C->B\",\"A->C\",\"B->A\",\"B->C\",\"A->C\"]",
                  },
                  {
                    input: "n=1",
                    expected: "[\"A->C\"]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("hanoi")&&c.includes("move"),
              },
              {
                id: "dsa-search-recursion-04",
                title: "Power of X^N (Recursion)",
                desc: "Compute x^n using recursion",
                inputExample: "x=2,n=10",
                outputExample: "1024",
                constraints: [
                  "-100<=x<=100",
                  "0<=n<=10",
                ],
                templates: {
                  python: "def my_pow(x,n):\\n    if n==0: return 1\\n    h=my_pow(x,n//2)\\n    return h*h if n%2==0 else x*h*h\\n",
                  javascript: "function myPow(x,n){\\n    if(n===0) return 1;\\n    const h=myPow(x,Math.floor(n/2));\\n    return n%2===0?h*h:x*h*h;\\n}\\n",
                },
                testCases: [
                  {
                    input: "x=2,n=10",
                    expected: "1024",
                  },
                  {
                    input: "x=3,n=0",
                    expected: "1",
                  },
                  {
                    input: "x=5,n=1",
                    expected: "5",
                  },
                ],
                verifyKeyword: (c)=>c.includes("myPow")||c.includes("my_pow"),
              },
              {
                id: "dsa-search-recursion-05",
                title: "Generate Parentheses",
                desc: "Generate all well-formed parentheses",
                inputExample: "n=3",
                outputExample: "[\"((()))\",\"(()())\",\"(())()\",\"()(())\",\"()()()\"]",
                constraints: [
                  "1<=n<=8",
                ],
                templates: {
                  python: "def gen_parens(n):\\n    res=[]\\n    def dfs(o,c,s):\\n        if o==n and c==n: res.append(s); return\\n        if o<n: dfs(o+1,c,s+\"(\")\\n        if c<o: dfs(o,c+1,s+\")\")\\n    dfs(0,0,\"\"); return res\\n",
                  javascript: "function genParens(n){\\n    const res=[];\\n    function dfs(o,c,s){\\n        if(o===n&&c===n){res.push(s);return;}\\n        if(o<n) dfs(o+1,c,s+\"(\");\\n        if(c<o) dfs(o,c+1,s+\")\");\\n    }\\n    dfs(0,0,\"\"); return res;\\n}\\n",
                },
                testCases: [
                  {
                    input: "n=3",
                    expected: "[\"((()))\",\"(()())\",\"(())()\",\"()(())\",\"()()()\"]",
                  },
                  {
                    input: "n=1",
                    expected: "[\"()\"]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("dfs")&&c.includes("parent"),
              },
              {
                id: "dsa-search-recursion-06",
                title: "Subsets (Recursion)",
                desc: "Generate all subsets of array",
                inputExample: "arr=[1,2,3]",
                outputExample: "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]",
                constraints: [
                  "1<=len<=10",
                ],
                templates: {
                  python: "def subsets(arr):\\n    res=[]\\n    def dfs(i,path):\\n        res.append(path[:])\\n        for j in range(i,len(arr)):\\n            path.append(arr[j]); dfs(j+1,path); path.pop()\\n    dfs(0,[]); return res\\n",
                  javascript: "function subsets(arr){\\n    const res=[];\\n    function dfs(i,path){\\n        res.push([...path]);\\n        for(let j=i;j<arr.length;j++){path.push(arr[j]);dfs(j+1,path);path.pop();}\\n    }\\n    dfs(0,[]); return res;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[1,2,3]",
                    expected: "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]",
                  },
                  {
                    input: "arr=[0]",
                    expected: "[[],[0]]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("dfs")&&c.includes("subset"),
              },
              {
                id: "dsa-search-recursion-07",
                title: "Permutations (Recursion)",
                desc: "Generate all permutations",
                inputExample: "arr=[1,2,3]",
                outputExample: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]",
                constraints: [
                  "1<=len<=10",
                ],
                templates: {
                  python: "def permute(arr):\\n    res=[]; n=len(arr)\\n    def dfs(path,used):\\n        if len(path)==n: res.append(path[:]); return\\n        for i in range(n):\\n            if used[i]: continue\\n            used[i]=True; path.append(arr[i])\\n            dfs(path,used); path.pop(); used[i]=False\\n    dfs([],[False]*n); return res\\n",
                  javascript: "function permute(arr){\\n    const res=[]; const n=arr.length;\\n    function dfs(path,used){\\n        if(path.length===n){res.push([...path]);return;}\\n        for(let i=0;i<n;i++){\\n            if(used[i]) continue;\\n            used[i]=true; path.push(arr[i]);\\n            dfs(path,used); path.pop(); used[i]=false;\\n        }\\n    }\\n    dfs([],new Array(n).fill(false)); return res;\\n}\\n",
                },
                testCases: [
                  {
                    input: "arr=[1,2,3]",
                    expected: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]",
                  },
                  {
                    input: "arr=[0,1]",
                    expected: "[[0,1],[1,0]]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("used")&&c.includes("dfs"),
              },
              {
                id: "dsa-search-recursion-08",
                title: "Combination Sum",
                desc: "Find combos that sum to target",
                inputExample: "candidates=[2,3,6,7],target=7",
                outputExample: "[[2,2,3],[7]]",
                constraints: [
                  "1<=len<=30",
                ],
                templates: {
                  python: "def combo_sum(candidates,target):\\n    res=[]\\n    def dfs(i,path,s):\\n        if s==target: res.append(path[:]); return\\n        if i>=len(candidates) or s>target: return\\n        path.append(candidates[i]); dfs(i,path,s+candidates[i]); path.pop()\\n        dfs(i+1,path,s)\\n    dfs(0,[],0); return res\\n",
                  javascript: "function comboSum(candidates,target){\\n    const res=[];\\n    function dfs(i,path,s){\\n        if(s===target){res.push([...path]);return;}\\n        if(i>=candidates.length||s>target) return;\\n        path.push(candidates[i]); dfs(i,path,s+candidates[i]); path.pop();\\n        dfs(i+1,path,s);\\n    }\\n    dfs(0,[],0); return res;\\n}\\n",
                },
                testCases: [
                  {
                    input: "candidates=[2,3,6,7],target=7",
                    expected: "[[2,2,3],[7]]",
                  },
                  {
                    input: "candidates=[2],target=1",
                    expected: "[]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("combination")&&c.includes("dfs"),
              },
              {
                id: "dsa-search-recursion-09",
                title: "N-Queens",
                desc: "Place n queens on n×n board",
                inputExample: "n=4",
                outputExample: "[[\".Q..\",\"...Q\",\"Q...\",\"..Q.\"],[\"..Q.\",\"Q...\",\"...Q\",\".Q..\"]]",
                constraints: [
                  "1<=n<=9",
                ],
                templates: {
                  python: "def solve_nqueens(n):\\n    cols=set(); diag=set(); adiag=set(); res=[]; board=[[\".\"]*n for _ in range(n)]\\n    def dfs(r):\\n        if r==n: res.append([\"\".join(row) for row in board]); return\\n        for c in range(n):\\n            if c in cols or (r-c) in diag or (r+c) in adiag: continue\\n            cols.add(c); diag.add(r-c); adiag.add(r+c); board[r][c]=\"Q\"\\n            dfs(r+1)\\n            cols.remove(c); diag.remove(r-c); adiag.remove(r+c); board[r][c]=\".\"\\n    dfs(0); return res\\n",
                  javascript: "function solveNQueens(n){\\n    const cols=new Set(),diag=new Set(),adiag=new Set(),res=[],board=Array.from({length:n},()=>new Array(n).fill(\".\"));\\n    function dfs(r){\\n        if(r===n){res.push(board.map(row=>row.join(\"\")));return;}\\n        for(let c=0;c<n;c++){\\n            if(cols.has(c)||diag.has(r-c)||adiag.has(r+c)) continue;\\n            cols.add(c); diag.add(r-c); adiag.add(r+c); board[r][c]=\"Q\";\\n            dfs(r+1);\\n            cols.delete(c); diag.delete(r-c); adiag.delete(r+c); board[r][c]=\".\";\\n        }\\n    }\\n    dfs(0); return res;\\n}\\n",
                },
                testCases: [
                  {
                    input: "n=4",
                    expected: "[[\"Q...\",\"...Q\",\"..Q.\"],[\".Q..\",\"...Q\",\"Q...\",\"..Q.\"]]",
                  },
                  {
                    input: "n=1",
                    expected: "[[\"Q\"]]",
                  },
                ],
                verifyKeyword: (c)=>c.includes("queen")&&c.includes("diag"),
              },
              {
                id: "dsa-search-recursion-10",
                title: "Sudoku Solver",
                desc: "Solve 9x9 sudoku board",
                inputExample: "board=[[5,3,.,.,7,.,.,.,.],...]",
                outputExample: "[[5,3,4,6,7,8,9,1,2],...]",
                constraints: [
                  "Board=9x9",
                ],
                templates: {
                  python: "def solve_sudoku(board):\\n    def ok(r,c,v):\\n        for i in range(9):\\n            if board[r][i]==v or board[i][c]==v: return False\\n            br, bc = 3*(r//3)+i//3, 3*(c//3)+i%3\\n            if board[br][bc]==v: return False\\n        return True\\n    def dfs():\\n        for i in range(9):\\n            for j in range(9):\\n                if board[i][j]==\".\":\\n                    for v in \"123456789\":\\n                        if ok(i,j,v): board[i][j]=v\\n                            if dfs(): return True\\n                            board[i][j]=\".\"\\n                    return False\\n        return True\\n    dfs(); return board\\n",
                  javascript: "function solveSudoku(board){\\n    function ok(r,c,v){\\n        for(let i=0;i<9;i++){\\n            if(board[r][i]===v||board[i][c]===v) return false;\\n            const br=3*Math.floor(r/3)+Math.floor(i/3),bc=3*Math.floor(c/3)+i%3;\\n            if(board[br][bc]===v) return false;\\n        }\\n        return true;\\n    }\\n    function dfs(){\\n        for(let i=0;i<9;i++) for(let j=0;j<9;j++)\\n            if(board[i][j]===\".\"){\\n                for(let v=1;v<=9;v++){\\n                    if(ok(i,j,String(v))){\\n                        board[i][j]=String(v);\\n                        if(dfs()) return true;\\n                        board[i][j]=\".\";\\n                    }\\n                }\\n                return false;\\n            }\\n        return true;\\n    }\\n    dfs(); return board;\\n}\\n",
                },
                testCases: [
                  {
                    input: "board=[[\"5\",\"3\",\".\",\".\",\"7\",\".\",\".\",\".\",\".\"],[\"6\",\".\",\".\",\"1\",\"9\",\"5\",\".\",\".\",\".\"],[\".\",\"9\",\"8\",\".\",\".\",\".\",\".\",\"6\",\".\"],[\"8\",\".\",\".\",\".\",\"6\",\".\",\".\",\".\",\"3\"],[\"4\",\".\",\".\",\"8\",\".\",\"3\",\".\",\".\",\"1\"],[\"7\",\".\",\".\",\".\",\"2\",\".\",\".\",\".\",\"6\"],[\".\",\"6\",\".\",\".\",\".\",\".\",\"2\",\"8\",\".\"],[\".\",\".\",\".\",\"4\",\"1\",\"9\",\".\",\".\",\"5\"],[\".\",\".\",\".\",\".\",\"8\",\".\",\".\",\"7\",\"9\"]]",
                    expected: "solved board",
                  },
                  {
                    input: "board=full valid board",
                    expected: "same board",
                  },
                ],
                verifyKeyword: (c)=>c.includes("sudoku")||c.includes("backtrack"),
              },
            ],
          },
        ],
      },
    ],
  },
];

export default DSA_CONCEPTS;
