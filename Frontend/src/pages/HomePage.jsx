import { Container, SimpleGrid, Text, VStack, Button, HStack, Box } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useProductStore } from "../store/product";
import ProductCard from "../components/ProductCard";
import { FaMobileAlt, FaTabletAlt, FaHeadphones, FaLaptop, FaPlug, FaVolumeUp } from "react-icons/fa";
import { MdWatch } from "react-icons/md";

const categories = [
	{ name: "iPhone", icon: FaMobileAlt },
	{ name: "iPad", icon: FaTabletAlt },
	{ name: "AirPods", icon: FaHeadphones },
	{ name: "Watch", icon: MdWatch },
	{ name: "Mac", icon: FaLaptop },
	{ name: "Accessories", icon: FaPlug },
	{ name: "Speakers", icon: FaVolumeUp },
];

const HomePage = () => {
	const { fetchProducts, products } = useProductStore();
	const [selectedCategory, setSelectedCategory] = useState(null);

	useEffect(() => {
		fetchProducts();
	}, [fetchProducts]);

	const filteredProducts = selectedCategory
		? products.filter((product) => product.category === selectedCategory)
		: products;

	return (
		<Container maxW='container.xl' py={12}>
			<VStack spacing={8}>
				<Text
					fontSize={"30"}
					fontWeight={"bold"}
					bgGradient={"linear(to-r, cyan.400, blue.500)"}
					bgClip={"text"}
					textAlign={"center"}
				>
					Current Products 🚀
				</Text>

				<HStack spacing={4} wrap="wrap" justify="center">
					<Button
						variant={selectedCategory === null ? "solid" : "outline"}
						colorScheme="blue"
						onClick={() => setSelectedCategory(null)}
					>
						All
					</Button>
					{categories.map((cat) => (
						<Button
							key={cat.name}
							leftIcon={<cat.icon />}
							variant={selectedCategory === cat.name ? "solid" : "outline"}
							colorScheme="blue"
							onClick={() => setSelectedCategory(cat.name)}
						>
							{cat.name}
						</Button>
					))}
				</HStack>

				<SimpleGrid
					columns={{
						base: 1,
						md: 2,
						lg: 3,
					}}
					spacing={10}
					w={"full"}
				>
					{filteredProducts.map((product) => (
						<ProductCard key={product._id} product={product} />
					))}
				</SimpleGrid>

				{filteredProducts.length === 0 && (
					<Text fontSize='xl' textAlign={"center"} fontWeight='bold' color='gray.500'>
						No products found 😢{" "}
						<Link to={"/create"}>
							<Text as='span' color='blue.500' _hover={{ textDecoration: "underline" }}>
								Create a product
							</Text>
						</Link>
					</Text>
				)}
			</VStack>
		</Container>
	);
};
export default HomePage;