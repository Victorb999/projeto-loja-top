import { renderHook, act, waitFor } from '@testing-library/react'
import { useProductSelect } from '../useProductSelect'
import useStore from '@/store/store'

// Mock do fetch global
global.fetch = jest.fn()

const mockProducts = [
    { id: 1, name: 'Produto A', price: 10.5 },
    { id: 2, name: 'Produto B', price: 20.0 },
]

describe('useProductSelect', () => {
    beforeEach(() => {
        jest.clearAllMocks()
        useStore.setState({
            itemsProductsSelected: [],
            saleSelected: null
        })
            ; (global.fetch as jest.Mock).mockResolvedValue({
                json: jest.fn().mockResolvedValue(mockProducts),
            })
    })

    it('deve buscar produtos ao montar o hook', async () => {
        renderHook(() => useProductSelect())

        await waitFor(() => {
            expect(global.fetch).toHaveBeenCalledWith('/api/products?orderBy=name')
        })
    })

    it('deve adicionar um produto com a quantidade pedida', async () => {
        const { result } = renderHook(() => useProductSelect())
        await waitFor(() => expect(result.current.products).toHaveLength(2))

        act(() => {
            result.current.addProduct(mockProducts[0] as any, 2)
        })

        expect(useStore.getState().itemsProductsSelected).toEqual([
            { id: 1, name: 'Produto A', price: 10.5, quantity: 2 },
        ])
    })

    it('deve somar a quantidade se o produto ja estiver no carrinho', async () => {
        const { result } = renderHook(() => useProductSelect())
        await waitFor(() => expect(result.current.products).toHaveLength(2))

        act(() => {
            result.current.addProduct(mockProducts[0] as any, 1)
        })
        act(() => {
            result.current.addProduct(mockProducts[0] as any, 3)
        })

        expect(useStore.getState().itemsProductsSelected).toHaveLength(1)
        expect(useStore.getState().itemsProductsSelected[0].quantity).toBe(4)
    })

    it('deve remover o item quando a quantidade chega a zero', async () => {
        const { result } = renderHook(() => useProductSelect())
        await waitFor(() => expect(result.current.products).toHaveLength(2))

        act(() => {
            result.current.addProduct(mockProducts[0] as any, 1)
            result.current.addProduct(mockProducts[1] as any, 1)
        })
        act(() => {
            result.current.setQuantity(1, 0)
        })

        expect(useStore.getState().itemsProductsSelected.map((item) => item.id)).toEqual([2])
    })
})
