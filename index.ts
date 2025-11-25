export function merge (collection_1: number[], collection_2: number[], collection_3: number[]) : number [] {
  // Given first and third collections are sorted in ascending order
  // Given second collection is sorted in descending order
  const largestLength = collection_1.length + collection_2.length + collection_3.length;

  // Now, iteration on each collection to merge them into one sorted collection
  let col1Index = 0;
  let col2Index = collection_2.length - 1;
  let col3Index = 0;

  const sortedCollection: number[] = [];
  for(let i = 0; i < largestLength; i++) {
    // Find the smallest value among the three collections
    const col1Value = col1Index < collection_1.length ? collection_1[col1Index] : Number.MAX_SAFE_INTEGER;
    const col2Value = col2Index >= 0 ? collection_2[col2Index] : Number.MAX_SAFE_INTEGER;
    const col3Value = col3Index < collection_3.length ? collection_3[col3Index] : Number.MAX_SAFE_INTEGER;

    if(col1Value <= col2Value && col1Value <= col3Value) {
      sortedCollection.push(col1Value);
      col1Index++;
      continue;
    }
    
    if(col2Value <= col1Value && col2Value <= col3Value) {
      sortedCollection.push(col2Value);
      col2Index--;
      continue;
    }
    
    if (col3Value <= col1Value && col3Value <= col2Value) {
      sortedCollection.push(col3Value);
      col3Index++;
      continue;
    }
  }

  return sortedCollection;
}