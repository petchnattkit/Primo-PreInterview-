# How to Setup Project

- Run `npm init` to initilize the node project.json
- install these dependencies
  - `tsx` - Use for running the typescript file.
  - `typescript` - Dependecies file of the `tsx` module
  - `@type:node` - Type of Node to help typescript server understand.

# How to design the merge function

- Write a simple unit test on the merge function

```
// At the top of the file
import assert from "node:assert"
import { describe, test } from "node:test"
import { merge } from "./index.ts"

describe("Merge Function", () => {
  it("Should sort the input correctly", () => {
    const expected = [1, 2, 3, 4, 5, 6, 7, 8, 9]
    const result = merge([1, 2, 3], [9, 8, 7], [4, 5, 6])
    assert.deepStrictEqual(expected, result);
  })
})
```

- Update the merge function then run the test again.
- Keep this loop until your code covers every aspect of the requirement