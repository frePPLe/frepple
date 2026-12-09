/***************************************************************************
 *                                                                         *
 * Copyright (C) 2007-2015 by frePPLe bv                                   *
 *                                                                         *
 * Permission is hereby granted, free of charge, to any person obtaining   *
 * a copy of this software and associated documentation files (the         *
 * "Software"), to deal in the Software without restriction, including     *
 * without limitation the rights to use, copy, modify, merge, publish,     *
 * distribute, sublicense, and/or sell copies of the Software, and to      *
 * permit persons to whom the Software is furnished to do so, subject to   *
 * the following conditions:                                               *
 *                                                                         *
 * The above copyright notice and this permission notice shall be          *
 * included in all copies or substantial portions of the Software.         *
 *                                                                         *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,         *
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF      *
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND                   *
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE  *
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION  *
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION   *
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.         *
 *                                                                         *
 ***************************************************************************/

#include <signal.h>

#include <cstdlib>
#include <cstring>
#include <filesystem>
#include <iostream>
#include <sstream>

#include "frepple/json.h"
#include "frepple/model.h"
#include "frepple/solver.h"
#include "frepple/xml.h"
using namespace std;
using namespace frepple;
using namespace frepple::utils;

namespace frepple {
void initializeFrepple();
}

#ifndef NDEBUG
extern "C" const char* __asan_default_options() {
  return "detect_leaks=0:halt_on_error=1:abort_on_error=1";
}
#endif

void usage() {
  cout
      << "\nfrePPLe v" << PACKAGE_VERSION
      << " command line application\n"
         "\nUsage:\n"
         "  frepple [options] [files | directories]\n"
         "\nThis program reads XML input data, and executes the modeling and\n"
         "planning commands included in them.\n"
         "The XML input can be provided in the following ways:\n"
         "  - Passing one or more XML files and/or directories as arguments.\n"
         "    When a directory is specified, the application will process\n"
         "    all files with the extension '.xml'.\n"
         "  - Passing one or more Python files with the extension '.py'\n"
         "    The Python commands are executed in the embedded interpreter.\n"
         "  - When passing no file or directory arguments, input will be read\n"
         "    from the standard input. XML data can be piped to the "
         "application.\n"
         "\nOptions:\n"
         "  -validate -v  Validate the XML input for correctness.\n"
         "  -check -c     Only validate the input, without executing the "
         "content.\n"
         "  -? -h -help   Show these instructions.\n"
         "\nEnvironment: The variable FREPPLE_HOME optionally points to a\n"
         "     directory where the initialization and license files\n"
         "     will be searched.\n"
         "\nReturn codes: 0 when successful, non-zero in case of errors\n"
         "\nMore information on this program: http://www.frepple.com\n\n\n";
}

void handler(int sig) {
  logger << "Planning engine terminating due to ";
  bool stacktrace = true;
  switch (sig) {
    case SIGHUP:
      logger << "hangup signal";
      stacktrace = false;
      break;
    case SIGINT:
      logger << "interrupt signal";
      stacktrace = false;
      break;
    case SIGQUIT:
      logger << "quit signal";
      break;
    case SIGILL:
      logger << "illegal instruction";
      break;
    case SIGABRT:
      logger << "abort signal";
      break;
    case SIGBUS:
      logger << "bad memory access";
      break;
    case SIGFPE:
      logger << "floating-point exception";
      break;
    case SIGKILL:
      logger << "kill signal";
      stacktrace = false;
      break;
    case SIGSEGV:
      logger << "segmentation violation";
      break;
    case SIGTERM:
      logger << "termination signal";
      break;
    case SIGSTKFLT:
      logger << "stack fault on coprocressor";
      break;
    case SIGXCPU:
      logger << "CPU limit reached";
      stacktrace = false;
      break;
    case SIGXFSZ:
      logger << "file size limit reached";
      stacktrace = false;
      break;
    default:
      logger << "signal " << sig;
  }
  logger << endl;
  if (stacktrace) Environment::printStackTrace();
  exit(sig);
}

int main(int argc, char* argv[]) {
  // Install signal handlers.
  // In a debug build we don't do it, to allow debuggers to handle the
  // signal themselves.
#if !defined(DEBUG)
#ifdef SIGHUP
  signal(SIGHUP, handler);
#endif
#ifdef SIGINT
  signal(SIGINT, handler);
#endif
#ifdef SIGQUIT
  signal(SIGQUIT, handler);
#endif
#ifdef SIGILL
  signal(SIGILL, handler);
#endif
#ifdef SIGABRT
  signal(SIGABRT, handler);
#endif
#ifdef SIGBUS
  signal(SIGBUS, handler);
#endif
#ifdef SIGFPE
  signal(SIGFPE, handler);
#endif
#ifdef SIGKILL
  signal(SIGKILL, handler);
#endif
#ifdef SIGSEGV
  signal(SIGSEGV, handler);
#endif
#ifdef SIGTERM
  signal(SIGTERM, handler);
#endif
#ifdef SIGSTKFLT
  signal(SIGSTKFLT, handler);
#endif
#ifdef SIGXCPU
  signal(SIGXCPU, handler);
#endif
#ifdef SIGXFSZ
  signal(SIGXFSZ, handler);
#endif
#endif

  // Storing the chosen options...
  bool validate = false;
  bool validate_only = false;
  bool input = false;

  try {
    // Analyze the command line arguments.
    for (int i = 1; i < argc; ++i) {
      if (argv[i][0] == '-') {
        // An option on the command line
        if (!strcmp(argv[i], "-validate") || !strcmp(argv[i], "-v"))
          validate = true;
        else if (!strcmp(argv[i], "-check") || !strcmp(argv[i], "-c"))
          validate_only = true;
        else {
          if (strcmp(argv[i], "-?") && strcmp(argv[i], "-h") &&
              strcmp(argv[i], "-help"))
            cout << "\nError: Option '" << argv[i] << "' not recognized.\n";
          usage();
          return EXIT_FAILURE;
        }
      } else {
        // A file or directory name on the command line
        if (!input) {
          // Initialize the library if this wasn't done before
          initializeFrepple();
          input = true;
        }
        filesystem::path p(argv[i]);
        if (p.extension() == ".py")
          PythonInterpreter::executeFile(argv[i]);
        else if (p.extension() == ".json") {
          JSONInputFile(argv[i]).parse(&Plan::instance());
        } else {
          auto parser = XMLInputFile(argv[i]);
          parser.setAllowPython(true);
          if (validate_only)
            parser.parse(nullptr, true);
          else
            parser.parse(&Plan::instance(), validate);
        }
      }
    }

    // When no filenames are specified, we read the standard input
    if (!input) {
      initializeFrepple();
      xercesc::StdInInputSource in;
      auto parser = XMLInput();
      parser.setAllowPython(true);
      if (validate_only)
        parser.parse(in, nullptr, true);
      else
        parser.parse(in, &Plan::instance(), validate);
    }
  } catch (const exception& e) {
    ostringstream ch;
    ch << "Error: " << e.what();
    logger << ch.str() << '\n';
    return EXIT_FAILURE;
  } catch (...) {
    logger << "Error: Unknown exception type\n";
    return EXIT_FAILURE;
  }
  return EXIT_SUCCESS;
}
