# git-wrapped-internal-site

This repository only holds the built and encrypted output of the internal instance of Acción Docente Wrapped, published at <https://wrapped.didactika.org>.

- Every file in `data/people/` is encrypted with a different key for each person. Without the personal key it holds nothing readable.
- The `Wrapped` workflow of `didactika/git-wrapped-internal` (a private repository) generates and publishes the content automatically, always as a single commit on `main`.
- Do not edit this repository by hand: any change is lost on the next publication.
