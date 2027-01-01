# End to end, issue-188

Nothing in the worker or frontend calls the new helper, so no criterion can be tried on the running app.
The app checks only confirm that it still starts and serves its front page.

- `GET /`: 200 with the editor page. Pass.
- Screenshot of `/` (`review-e2e-1.png`): the page renders as normal. Pass.

Criteria 1, 2, 3 and 6 are shown by unit tests. Criteria 4 and 5 are shown by reading the files.
