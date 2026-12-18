# Run every test, or those of the areas you name, such as routes for test/routes.test.js. Nothing needs installing.
test *areas:
    #!/usr/bin/env sh
    if [ -z "{{areas}}" ]; then node --test test/; else for area in {{areas}}; do node --test "test/$area.test.js" || exit 1; done; fi
