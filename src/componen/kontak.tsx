import { kontak } from '../data/kontak'

function Kontak() {
	return (
		<section
			className="contact-section"
			id="kontak"
			aria-labelledby="contact-title"
		>
			<p className="contact-eyebrow">Kontak</p>
			<h2 id="contact-title">Hubungi Saya</h2>
			<a className="contact-link" href={`mailto:${kontak.email}`}>
				{kontak.email}
			</a>
		</section>
	)
}

export default Kontak
