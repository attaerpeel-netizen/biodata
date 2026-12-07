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

			<ul className="contact-list">
				<li>
					<span>Email</span>
					<a className="contact-link" href={`mailto:${kontak.email}`}>
						{kontak.email}
					</a>
				</li>
				<li>
					<span>GitHub</span>
					<a
						className="contact-link"
						href={kontak.githubUrl}
						target="_blank"
						rel="noreferrer"
					>
						attaerpeel-netizen
					</a>
				</li>
				<li>
					<span>Instagram</span>
					<a
						className="contact-link"
						href={kontak.instagramUrl}
						target="_blank"
						rel="noreferrer"
					>
						@attaaa_024
					</a>
				</li>
			</ul>
		</section>
	)
}

export default Kontak