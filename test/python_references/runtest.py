import os
import subprocess
import unittest


class PythonReferenceDiagnostics(unittest.TestCase):
    def run_engine(self, *, enabled, erase=False, error=False):
        env = os.environ.copy()
        env.pop("FREPPLE_DEBUG_PYTHON_REFS", None)
        if enabled:
            env["FREPPLE_DEBUG_PYTHON_REFS"] = "1"
        env["TEST_ERASE"] = "1" if erase else "0"
        env["TEST_REFERRERS_ERROR"] = "1" if error else "0"
        result = subprocess.run(
            [env["EXECUTABLE"], "python_references.py"],
            env=env,
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            text=True,
            timeout=30,
        )
        self.assertEqual(result.returncode, 0, result.stdout)
        self.assertIn("deletion completed", result.stdout)
        return result.stdout

    def test_opt_in_and_referrers(self):
        output = self.run_engine(enabled=False)
        self.assertIn("object that is still referenced", output)
        self.assertNotIn("Python reference diagnostics:", output)

        output = self.run_engine(enabled=True)
        self.assertIn("Python reference diagnostics:", output)
        self.assertIn("dictionary key: held_calendar", output)
        self.assertIn("Referrer list", output)
        self.assertIn("index: 0", output)
        self.assertIn("Holder at ", output)
        self.assertIn("python_references.py:", output)

    def test_reacquires_gil_and_reports_errors(self):
        output = self.run_engine(enabled=True, erase=True)
        self.assertIn("dictionary key: held_calendar", output)

        output = self.run_engine(enabled=True, error=True)
        self.assertIn("Python reference diagnostics failed: RuntimeError", output)


if __name__ == "__main__":
    unittest.main()
