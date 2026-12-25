# AGENTS.md - frepple Agent Contribution Proposal

This file defines repository-wide guidance for coding agents working in this
repository. Follow it for implementation, debugging, testing, documentation,
and review tasks.

## What is frepple

Frepple is an application providing advanced planning and scheduling capabilities
for manufacturing and distribution companies.

## Architecture

- A PostgreSQL database for data persistence.
- A C++ planning engine for the planning algorithms.
  It integrates Python as a scripting language.
- A Django-based web application backend.
- A browser-based user interface based on Vue (with some parts still in Django)
- Software is packaged on an Ubuntu-based container image.

## Software stack

- Ubuntu 24 LTS drives the stack.
  We go with the software versions that are standard on it.
- PostgreSQL 16 and higher
- C++ language version 23
- Django 5.2
- CPython 3.12
- Vue 3.5
- Visual Studio Code is the IDE of choice
- GitHub Actions for continuous integration

## AI usage policy

This project sees AI as a productivity tool supporting human developers.

Only write code also a human coder would have written.
- Avoid writing an excessive number of unit tests.

Code simplicity and readability are key.
- Avoid creating too many helper functions that impact readability

Never commit, amend, rebase, reset, or alter history.

## Coding guidelines

- Frepple is used in security-sensitive environments. It is also deployed as
  a SaaS service in the cloud.
  Secure coding practices are a must.
- Backward compatibility is an important requirement.
  We are careful to break it and always think of the migration path.
- Unit tests remain focused on user-visible functionality.
  We avoid low-level tests on technical details.

### PostgreSQL database

- The database schema is managed by Django.
- Django migrations control for schema changes.
- Frepple uses multiple identical databases to store different datasets.
  For any SQL it is important to find the database to run on.

### C++ planning engine

- Found in the folders:
  - `src/`: C++ planning engine, solver, and command-line/runtime integration.
  - `include/`: public C++ headers.
  - `test/`: planning-engine test suites and fixtures.
  - `freppledb/*/commands.py`: Python code executed by the planning engine
- CMake is used for the builds
- Use Google code style autoformatting
- Naming convention for classes is PascalCase. Eg OperationPlan
- Naming convention for methods is "verb + capitalized noun". Eg setField


```bash
# Initialize
cmake -B build -DCMAKE_BUILD_TYPE=Release

# Compile
cmake --build build --config Release --target frepple-main -- -j 4

# Test
cd test
./runtest.py
```

### Django web application backend

- Found in the folders:
  - `freppledb/`
  - `venv` auto-generated virtual environment
- Subfolders for each addon
- Use frepplectl.py as command line interface for Django.
- Use black autoformatting
- Run all Python from the virtual environment in the `venv` folder or through `frepplectl.py`.
- Naming convention for classes or function is PascalCase. Eg ResourceSummary
- Preferred naming convention for methods is "verb + capitalized noun", but deviations are acceptable. Eg getScenarios

```bash
# Initialize
./frepplectl.py createdatabase
./frepplectl.py migrate
./frepplectl.py loaddata manufacturing_demo

# Run web server
./frepplectl.py runserver

# Run test suite
./frepplectl.py test freppledb
```

### Vue user interface frontend

- Found in the folders:
  - `freppledb/*/frontend/`: Vue and JavaScript frontend code.
  - `freppledb/common/static/css/`: CSS style sheets
- Shared frontend code lives in `freppledb/common/frontend/`.
- Use prettier autoformatting
- Use pnpm as package manager
- CSS styles are defined in order of preference in:
  - Application-wide stylesheet that defines the theme
  - On HTML elements using bootstrap or theme classes
  - On HTML elements using inline styles
  We avoid putting a style section in the Vue code.
- Use grunt for compiling Vue, minifying JavaScript and compiling
  style sheets.
- Mark translatable strings in the code for i18n.
- Avoid changing translation strings (including their case) to avoid
  breaking the existing translations.

```bash
# Initialize
pnpm install

# Compile
grunt

# Run web server
./frepplectl.py runserver

# Test
./frepplectl.py test
```

### Documentation

- Found in the folders:
  - `doc/`: source documentation.
- The documentation needs to remain user-focused and beginner-friendly.
  Refrain from documenting very low-level implementation details.
- Sphinx converts the rst files into html pages.

```bash
# Build documentation
cmake -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build --config Release --target doc
```

### CI/CD

- Found in the folders:
  - `.github/workflows/`: CI build and test definitions.

### Container image

- Found in the folders:
  - `contrib/`: containers and supporting integrations.
- Use the CMake target "docker" to build an image.
- Use the frepple_container Django command to launch a container.

```bash
# Build container image
cmake -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build --config Release --target docker

# Run a Frepple container
./frepplectl.py frepple_container
```
