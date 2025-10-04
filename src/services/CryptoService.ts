import axios from "axios"
import { CryptoCurrenciesResponseSchema, CryptoPriceSchema } from "../schema/crypto-schema"
import type { Pair } from "../types"


export async function getCryptos() {
  const num = 20
  const url = `https://min-api.cryptocompare.com/data/top/mktcapfull?limit=${num}&tsym=USD`
  const {data:{Data}} = await axios(url)
  const result = CryptoCurrenciesResponseSchema.safeParse(Data)
  if(result.success){
    return result.data
  }
}
export async function fetchCurrentCryptoPrice(pair: Pair) {
    
    const url = `https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${pair.criptocurrency}&tsyms=${pair.currency}`
    const {data:{DISPLAY}} = await axios(url)
    console.log(DISPLAY[pair.criptocurrency][pair.currency])
    const result = CryptoPriceSchema.safeParse(DISPLAY[pair.criptocurrency][pair.currency])
    if(result.success) {
      return result.data
    }
}