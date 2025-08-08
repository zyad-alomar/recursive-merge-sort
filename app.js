let arr = [9, 8, 7, 6, 1, 2, 3];

function sort(arr, holder = [], i = 0) {
  if (i > arr.length) {
    let i = 0;
    let m = [];
    m = [].concat(
      merge(
        merge([...holder[i]], [...holder[i + 1]]),
        merge([...holder[i + 2]], [...holder[i + 3]])
      )
    );
    m = m.filter((val) => val !== undefined);
    return m;
  }
  holder.push(merge([arr[i]], [arr[i + 1]]));
  return sort(arr, holder, i + 2);
}

function merge(arr, arr2) {
  if (arr.length == 0) {
    return arr2;
  }
  if (arr2.length == 0) {
    return arr;
  }

  if (arr[0] < arr2[0]) {
    return [arr[0]].concat(merge(arr.slice(1), arr2));
  } else if (arr[0] > arr2[0]) {
    return [arr2[0]].concat(merge(arr, arr2.slice(1)));
  } else {
    return [arr[0], arr2[0]].concat(merge(arr.slice(1), arr2.slice(1)));
  }
}

console.log(sort(arr));
