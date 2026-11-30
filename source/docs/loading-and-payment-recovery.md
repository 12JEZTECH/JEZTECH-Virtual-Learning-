# Loading, login and payment recovery

Dashboard code and data load for the selected section. The opening overview omits lesson bodies, practical question sets, teacher accounts, assignment analytics, chat history and the user directory. Selecting the corresponding tool loads its authorised data. Existing API clients without a section parameter retain the original complete response. All server-side identity, admission, paid-access and role checks still apply.

Below-the-fold classroom tools load near the viewport, with an explicit load button for keyboard access. Loading and error boundaries offer a visible retry path. An expired dashboard session clears the protected view and provides a sign-in link returning to the assigned portal. Native ChatGPT identity remains the login method.

Access, registration and payment forms bound both response headers and bodies. Account/payment status renders independently of the optional M-Pesa provider panel. Polling refreshes verified access; the learner can continue to lessons once admission and payment access are active. A typed receipt never verifies itself.

The same learner can resubmit a registration receipt to recover its persisted status, without another payment record. An administrator retrying the exact same student-bound review receives the existing decision; a changed decision, student, amount or receipt is rejected. Audit rows and tuition expiry are not duplicated. Refresh records before repeating a timed-out save.

Production payment-provider setup is unchanged. These corrections do not enable or fabricate live Safaricom confirmation.

## Visible receipt submission

Manual tuition and registration forms display validation errors and persisted receipt confirmation directly beside the submit button, focus that message and scroll it into view. Pasted codes are trimmed and uppercased; the standard `CODE Confirmed` SMS prefix is accepted without truncating the first ten characters of arbitrary input. Saving clears the receipt field only after the server returns its record ID. Optional status refreshes do not delay the saved confirmation. Repeat receipts display their existing status. No live payment is verified from learner input.

## Expired sign-in recovery

A 401 response pauses dashboard reads until an explicit retry or sign-in. Repeated polling for the same section does not cancel an in-flight request; changing section cancels the old read and ignores stale results. A sign-in link returns to the selected dashboard section. Classroom access checks pause media and offer sign-in on 401, without redirecting to tuition renewal or implying that another payment is due. Actual expired tuition continues to use the existing renewal path. The inline tuition receipt confirmation follows verified/rejected status updates returned by the access page.
