const styles = `
@import url('https://fonts.googleapis.com/css2?family=Oswald:wght@600&display=swap');

.novo-loader {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: grid;
  place-items: center;
  background: #fff;
}
.novo-loader > * { grid-area: 1 / 1; }

.novo-ring {
  width: 128px;
  height: 128px;
  box-sizing: border-box;
  border-radius: 50%;
  border: 4px solid #f1eadf;
  border-top-color: #a99c70;
  border-right-color: #a99c70;
  animation: novo-spin 1.1s cubic-bezier(.55, .15, .45, .85) infinite;
}
.novo-word {
  color: #a99c70;
  font: 600 28px/1 Oswald, "Arial Narrow", sans-serif;
  letter-spacing: .04em;
}
@keyframes novo-spin { to { transform: rotate(360deg); } }
@keyframes novo-fade { 50% { opacity: .35; } }

@media (prefers-reduced-motion: reduce) {
  .novo-ring { animation: novo-fade 1.8s ease-in-out infinite; }
}
`;

export default function NovoLoader({ isLoading = true }) {
	if (!isLoading) return null;

	return (
		<div className='novo-loader' role='status' aria-label='Loading'>
			<style>{styles}</style>
			<div className='novo-ring' />
			<span className='novo-word' aria-hidden='true'>
				NOVO
			</span>
		</div>
	);
}
