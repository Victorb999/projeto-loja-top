import { renderHook, act } from '@testing-library/react'
import { useSale } from '../useSale'
import useStore from '@/store/store'
import { useToast } from '@/components/ui/use-toast'

// Mock do Zustand e Toast
jest.mock('@/components/ui/use-toast', () => ({
    useToast: jest.fn(),
}))

global.fetch = jest.fn()

describe('useSale', () => {
    const mockToast = jest.fn()

    beforeEach(() => {
        jest.clearAllMocks()
            ; (useToast as jest.Mock).mockReturnValue({ toast: mockToast })
        useStore.setState({
            customerSelected: null,
            itemsProductsSelected: [],
            saleSelected: null,
        })
    })

    it('abrir uma venda nova não grava nada no banco', () => {
        renderHook(() => useSale({ id: 'new' }))

        expect(global.fetch).not.toHaveBeenCalled()
    })

    it('ao salvar uma venda nova, cria a venda e grava os itens nela', async () => {
        ; (global.fetch as jest.Mock).mockResolvedValue({
            ok: true,
            json: jest.fn().mockResolvedValue({ newSale: { id: 42 } }),
        })
        const { result } = renderHook(() => useSale({ id: 'new' }))
        act(() => {
            useStore.setState({
                itemsProductsSelected: [{ id: 1, name: 'A', price: 10, quantity: 2 }],
            })
        })

        await act(async () => {
            await result.current.handleFinalizeSale(true)
        })

        const calls = (global.fetch as jest.Mock).mock.calls
        expect(calls.map(([url]) => url)).toEqual(['/api/sales', '/api/sale/42'])
        expect(JSON.parse(calls[1][1].body).items[0]).toMatchObject({ saleId: 42, quantity: 2 })
        expect(useStore.getState().saleSelected).toEqual({ id: 42 })
    })

    it('deve buscar uma venda existente se o ID não for "new"', async () => {
        const mockExistingSale = { id: 5, numberItems: 2, totalPrice: 50.0 }
            ; (global.fetch as jest.Mock).mockResolvedValue({
                json: jest.fn().mockResolvedValue(mockExistingSale),
            })

        renderHook(() => useSale({ id: '5' }))

        expect(global.fetch).toHaveBeenCalledWith('/api/sale/5', expect.objectContaining({
            method: 'GET'
        }))
    })

    it('ao salvar, envia total com quantidade e não cria outra venda', async () => {
        ; (global.fetch as jest.Mock).mockResolvedValue({
            json: jest.fn().mockResolvedValue({ newSale: { id: 10 } }),
        })
        const { result } = renderHook(() => useSale({ id: 'new' }))
        act(() => {
            useStore.setState({
                itemsProductsSelected: [
                    { id: 1, name: 'A', price: 10, quantity: 3 },
                    { id: 2, name: 'B', price: 5, quantity: 1 },
                ],
                saleSelected: { id: 10 } as any,
            })
        })
            ; (global.fetch as jest.Mock).mockClear()

        await act(async () => {
            await result.current.handleFinalizeSale(true)
        })

        expect(global.fetch).toHaveBeenCalledTimes(1)
        const [url, options] = (global.fetch as jest.Mock).mock.calls[0]
        expect(url).toBe('/api/sale/10')
        expect(JSON.parse(options.body).totalPrice).toBe(35)
    })

    it('deve desabilitar o botão de finalizar se não houver itens ou forma de pagamento', () => {
        const { result } = renderHook(() => useSale({ id: 'new' }))

        // Inicialmente sem itens e sem pagamento
        expect(result.current.disableButtonFinish).toBe(true)

        // Simulando estado com itens mas sem pagamento
        act(() => {
            useStore.setState({
                itemsProductsSelected: [{ id: 1, name: 'Prod', price: 10, quantity: 1 }],
                saleSelected: { id: 1 } as any
            })
        })
        expect(result.current.disableButtonFinish).toBe(true)

        // Adicionando pagamento
        act(() => {
            result.current.setPaymentMethod('pix')
        })
        expect(result.current.disableButtonFinish).toBe(false)
    })
})
