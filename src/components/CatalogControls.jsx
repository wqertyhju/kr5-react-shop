import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';

function CatalogControls({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  sortType,
  onSortChange,
  categories = [],
}) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '2fr 1fr 1fr' },
        gap: 2,
        mb: 3,
      }}
    >
      <TextField
        label="Поиск по названию"
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
        size="small"
        fullWidth
      />

      <FormControl size="small" fullWidth>
        <InputLabel id="catalog-category-label">Категория</InputLabel>
        <Select
          labelId="catalog-category-label"
          label="Категория"
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <MenuItem value="all">Все категории</MenuItem>
          {categories.map((category) => (
            <MenuItem key={category} value={category}>
              {category}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl size="small" fullWidth>
        <InputLabel id="catalog-sort-label">Сортировка</InputLabel>
        <Select
          labelId="catalog-sort-label"
          label="Сортировка"
          value={sortType}
          onChange={(event) => onSortChange(event.target.value)}
        >
          <MenuItem value="default">По умолчанию</MenuItem>
          <MenuItem value="price-asc">Цена: по возрастанию</MenuItem>
          <MenuItem value="price-desc">Цена: по убыванию</MenuItem>
          <MenuItem value="title-asc">Название: А–Я</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}

export default CatalogControls;
