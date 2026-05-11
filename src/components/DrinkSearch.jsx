import { useMemo, useState } from "react";
import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CardMedia,
    Chip,
    CircularProgress,
    Container,
    Grid,
    TextField,
    Typography,
} from "@mui/material";
import { buscarDrinksPorNome } from "../contexts/drinkApi";
import { useDrink } from "../contexts/DrinkContext";

export default function DrinkSearch() {
    const [termoBusca, setTermoBusca] = useState("");// local que guarda o texto digitado no campo de busca
    const { drinks, setDrinks, loading, setLoading, erro, setErro } = useDrink();
    // useMemo usado para ordenar os drinks por nome
    // Ele só recalcula quando a lista de drinks mudar
    const drinksOrdenados = useMemo(() => {
        return [...drinks].sort((a, b) => a.strDrink.localeCompare(b.strDrink));
    }, [drinks]);

    // Validação: impede a busca se o campo estiver vazio
    async function buscarDrinks() {
        if (!termoBusca.trim()) {
            setErro("Digite o nome de um drink antes de buscar.");
            setDrinks([]);
            return;
        }

        try {
            setLoading(true);
            setErro("");
            setDrinks([]);

            const resultado = await buscarDrinksPorNome(termoBusca);   // Chama a função que busca os dados na API

            if (resultado.length === 0) {
                setErro("Nenhum drink encontrado com esse nome.");
                return;
            }

            setDrinks(resultado);// Salva os drinks encontrados no contexto
        } catch {
            setErro("Erro ao buscar drinks. Tente novamente.");
        } finally {
            setLoading(false);// Desativa o carregamento no final da busca
        }
    }
    function traduzirCategoria(categoria) {
        const traducoes = {
            Cocktail: "Coquetel",
            "Ordinary Drink": "Drink Tradicional",
            Shot: "Dose",
            Beer: "Cerveja",
            Coffee: "Café",
            Tea: "Chá",
            "Coffee / Tea": "Café / Chá",
            Soft_Drink: "Refrigerante",
            Cocoa: "Chocolate",
            Milk: "Leite",
            Punch: "Ponche",
            Homemade_Liqueur: "Licor Caseiro",
            Other: "Outros",
        };

        return traducoes[categoria] || categoria;
    }

    function traduzirTipo(tipo) {
        const traducoes = {
            Alcoholic: "Alcoólico",
            "Non alcoholic": "Não é alcoólico",
            Optional_alcohol: "Álcool é opcional",
        };

        return traducoes[tipo] || tipo;
    }
    return (
        <Container maxWidth="lg">
            <Box sx={{ pt: 6, textAlign: "center" }}>
                <Typography
                    variant="h2"
                    sx={{
                        fontWeight: 700,
                        mb: 1,
                        letterSpacing: 1,
                    }}
                >
                    DrinkMaster
                </Typography>

                <Typography
                    variant="body1"
                    sx={{
                        mb: 4,
                        color: "#d6d6d6",
                    }}
                >
                    Busque drinks e veja receitas, ingredientes e imagens.
                </Typography>

                <Box
                    sx={{
                        display: "flex",
                        gap: 2,
                        justifyContent: "center",
                        alignItems: "center",
                        mb: 4,
                        flexWrap: "wrap",
                    }}
                >
                    <TextField
                        label="Nome do drink"
                        placeholder="Ex: margarita, mojito, martini"
                        value={termoBusca}
                        onChange={(e) => setTermoBusca(e.target.value)}  // Atualiza o estado a cada letra digitada
                        onKeyDown={(e) => {
                            if (e.key === "Enter") buscarDrinks();// Permite buscar apertando Enter
                        }}
                        variant="filled"
                        InputLabelProps={{
                            sx: {
                                top: "2px",
                            },
                        }}
                        sx={{
                            width: { xs: "100%", sm: 320 },
                            background: "white",
                            borderRadius: 2,

                            "& .MuiFilledInput-root": {
                                backgroundColor: "white",
                                borderRadius: 2,
                            },

                            "& .MuiInputLabel-root": {
                                color: "#555",
                            },

                            "& .MuiInputLabel-root.Mui-focused": {
                                color: "#ff9800",
                            },
                        }}
                    />

                    <Button
                        variant="contained"
                        onClick={buscarDrinks}
                        sx={{
                            height: 56,
                            px: 4,
                            borderRadius: 2,
                            fontWeight: 700,
                            background: "#ff9800",
                            "&:hover": {
                                background: "#f57c00",
                            },
                        }}
                    >
                        Buscar
                    </Button>
                </Box>

                {erro && (
                    <Alert severity="error" sx={{ mb: 3 }}>
                        {erro}
                    </Alert>
                )}

                {loading && (
                    <Box sx={{ mb: 3 }}>
                        <CircularProgress />
                    </Box>
                )}

                <Grid container spacing={3} justifyContent="center">
                    {drinksOrdenados.map((drink) => (
                        <Grid item xs={12} sm={6} md={4} key={drink.idDrink}>
                            <Card
                                sx={{
                                    width: "100%",
                                    maxWidth: 360,
                                    mx: "auto",
                                    height: 560,
                                    background: "rgba(30, 30, 30, 0.95)",
                                    color: "white",
                                    borderRadius: 4,
                                    overflow: "hidden",
                                    boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
                                    transition: "0.3s",
                                    display: "flex",
                                    flexDirection: "column",

                                    border: "2px solid transparent",
                                    backgroundImage:
                                        "linear-gradient(#1e1e1e, #1e1e1e), linear-gradient(135deg, #ff9800, #ff4081, #7c4dff)",
                                    backgroundOrigin: "border-box",
                                    backgroundClip: "padding-box, border-box",

                                    "&:hover": {
                                        transform: "translateY(-8px) scale(1.02)",
                                        boxShadow: "0 18px 40px rgba(0,0,0,0.5)",
                                    },
                                }}
                            >
                                <CardMedia //imagem do Drink
                                    component="img"
                                    image={drink.strDrinkThumb}
                                    alt={drink.strDrink}
                                    sx={{
                                        height: 230,
                                        objectFit: "cover",
                                    }}
                                />

                                <CardContent
                                    sx={{
                                        p: 3,
                                        textAlign: "left",
                                        display: "flex",
                                        flexDirection: "column",
                                        flexGrow: 1,
                                    }}
                                >
                                    <Typography
                                        variant="h5"
                                        sx={{
                                            fontWeight: 700,
                                            mb: 1,
                                            minHeight: 64,
                                        }}
                                    >
                                        {drink.strDrink}{/* Nome do drink */}
                                    </Typography>

                                    <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 2 }}>
                                        <Chip
                                            label={traduzirCategoria(drink.strCategory) || "Sem categoria"}
                                            size="medium"
                                            sx={{
                                                background: "#ff9800",
                                                color: "white",
                                                fontWeight: 600,
                                                maxWidth: "100%",
                                                ".MuiChip-label": {
                                                    px: 1.5,
                                                },
                                            }}
                                        />

                                        <Chip
                                            label={traduzirTipo(drink.strAlcoholic) || "Tipo não informado"}
                                            size="medium"
                                            sx={{
                                                background: "#37474f",
                                                color: "white",
                                                fontWeight: 600,
                                                maxWidth: "100%",
                                                ".MuiChip-label": {
                                                    px: 1.5,
                                                },
                                            }}
                                        />
                                    </Box>
                                            {/* Informações adicionais */}
                                    <Typography
                                        variant="body2"
                                        sx={{ color: "#cfcfcf", mb: 1 }}
                                    >
                                        <strong>Copo:</strong> {drink.strGlass}
                                    </Typography>

                                    <Typography
                                        variant="body2"
                                        sx={{
                                            color: "#e0e0e0",
                                            lineHeight: 1.6,
                                            overflow: "hidden",
                                            display: "-webkit-box",
                                            WebkitLineClamp: 5,
                                            WebkitBoxOrient: "vertical",
                                        }}
                                    >
                                        {drink.strInstructions}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Box>
        </Container>
    );
}