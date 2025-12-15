## Setting up the Montreal Forced Aligner

The Montreal Forced Aligner (MFA) is a command-line utility for aligning speech to text.

### Prerequisites

* Anaconda or Miniconda
* A corpus of .wav and .TextGrid files

### Installation

The best way to install MFA is via a conda environment.

```bash
conda create -n aligner -c conda-forge montreal-forced-aligner
conda activate aligner
```

### Running an Alignment

1. Download a dictionary and acoustic model.
   ```bash
   mfa model download dictionary english_us_arpa
   mfa model download acoustic english_us_arpa
   ```

2. Validate your data.
   ```bash
   mfa validate /path/to/corpus english_us_arpa english_us_arpa
   ```

3. Align.
   ```bash
   mfa align /path/to/corpus english_us_arpa english_us_arpa /path/to/output
   ```