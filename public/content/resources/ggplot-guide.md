## Creating Publication-Ready Plots in R

Visualizing phonetic data effectively is crucial for communicating results. This guide covers how to style `ggplot2` plots for academic journals.

### 1. Basic Setup

Always start by setting a clean theme. `theme_minimal()` or `theme_classic()` are good starting points, but for journals, you often need to increase font sizes.

```r
library(ggplot2)

theme_publication <- theme_bw() +
  theme(text = element_text(size = 14, family = "Times"))
```

### 2. Plotting Vowels

When plotting vowel spaces, it is standard to reverse the axes.

```r
ggplot(data, aes(x = F2, y = F1, label = vowel)) +
  geom_text() +
  scale_x_reverse() +
  scale_y_reverse() +
  theme_publication
```

### 3. Saving High-Res Images

Use `ggsave` to export at 300 DPI.

```r
ggsave("figure1.png", width = 6, height = 4, dpi = 300)
```