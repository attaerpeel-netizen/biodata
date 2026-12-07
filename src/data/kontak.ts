import { biodata } from './biodata'

export interface DataKontak {
	email: string
}

export const kontak: DataKontak = {
	email: biodata.email,
}
