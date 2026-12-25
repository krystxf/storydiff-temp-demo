# storydiff temp demo

A throwaway repository that shows how [storydiff](https://github.com/krystxf/storydiff) reviews visual
changes in a pull request. It holds a tiny coffee shop Storybook and one workflow, taken from storydiff's
[Quickstart](https://github.com/krystxf/storydiff#quickstart).

1. A pull request changes how something looks.
2. storydiff takes screenshots of every story, before and after, and comments what changed.
3. You open the report from that comment, approve or reject each story, and press **Submit review**.
4. You post the comment that the report makes. The `storydiff` check follows it.

Odd stories live in src/Odd.stories.tsx.
They misbehave on purpose.
