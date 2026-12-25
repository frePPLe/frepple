import os
import sys

import frepple


class Holder:
    def __init__(self, value):
        self.value = value

    def __repr__(self):
        raise RuntimeError("referrer repr must not be called")


calendar = frepple.calendar(name="reference-test")
references = {"held_calendar": calendar, "tracked": []}
other_references = [calendar]
holder = Holder(calendar)

if os.environ.get("TEST_REFERRERS_ERROR") == "1":

    def reject_referrers(event, args):
        if event == "gc.get_referrers":
            raise RuntimeError("referrer inspection rejected")

    sys.addaudithook(reject_referrers)

if os.environ.get("TEST_ERASE") == "1":
    frepple.erase(True)
else:
    frepple.calendar(name="reference-test", action="R")

print("deletion completed", flush=True)
os._exit(0)
