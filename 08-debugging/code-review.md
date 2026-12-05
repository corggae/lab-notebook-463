## Code Review Exercise

Write your code review here in markdown format.

### Issue #1: Semantics not followed

In the history seciton, each card's "more info" button is not classified as a button semantically in the html code. It is instead listed as an anchor tag. A similar thing happens with form labels that use span elements instead of label elements. This is an accessibility issue because it does not follow HTML semantics and people who are using assistive tech will not be able to easily navigate either through keyboard or read through with a screenreader.

The solution is to switch the anchor tag to be a button. The same class can be listed in order to keep the styling. For example:
```<button type="button" class="more-info-button">More Info</button>```

### Issue #2: Submit and Reset button don't do anything

At the very end of the page, the submit and reset button for the request info section do not have functionality. You can type information, press reset and it will stay the same. Looking at the code it looks like the submit and reset buttons are not included in the <form> label. This means someone is not able to actually 'request info'. The solution is to move the buttons inside of the form.