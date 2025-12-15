## PhonTools

`PhonTools` is an R package designed to streamline the workflow of phonetic analysis. 

### Key Features

* **Vowel Normalization**: Implementation of Lobanov, Nearey, and Watt & Fabricius methods.
* **Plotting**: Easy wrapper functions for `ggplot2` to create vowel spaces.
* **Trajectory Analysis**: Tools for analyzing dynamic formant data (SSANOVA).

### Installation

```r
devtools::install_github("elenavance/phontools")
```

### Usage

```r
library(phontools)
data(vowels)
plot_vowels(vowels, method = "lobanov")
```