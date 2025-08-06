@layer utilities {
/_ Fine-grained Container Control _/
.container-custom {
@apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8;
}

.container-narrow {
@apply max-w-4xl mx-auto px-4 sm:px-6;
}

.container-wide {
@apply max-w-screen-2xl mx-auto px-4 sm:px-8;
}

/_ Responsive Typography System _/
.text-foundation-xs {
@apply text-xs sm:text-sm md:text-base;
}

.text-foundation-sm {
@apply text-sm sm:text-base md:text-lg;
}

.text-foundation-base {
@apply text-base sm:text-lg md:text-xl lg:text-2xl;
}

.heading-foundation-sm {
@apply text-xl sm:text-2xl md:text-3xl font-semibold;
}

.heading-foundation-lg {
@apply text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold;
}

/_ Responsive Spacing System _/
.spacing-foundation-xs {
@apply p-2 sm:p-3 md:p-4;
}

.spacing-foundation-sm {
@apply p-4 sm:p-6 md:p-8;
}
}
