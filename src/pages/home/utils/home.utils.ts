export const salaImage = (imagePath: string): string => {
	if (!imagePath) {
		return "http://localhost/storage/no-photos.png";
	}
	return `http://localhost/storage/${imagePath}`;
};
