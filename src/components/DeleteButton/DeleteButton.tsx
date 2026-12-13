import { Button } from "@/components/ui/button"
import { TrashIcon } from "@radix-ui/react-icons"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

interface DeleteButtonProps {
  onConfirm: () => Promise<void> | void
  disabled?: boolean
  label?: string
  title?: string
}
export const DeleteButton = ({
  onConfirm,
  disabled = false,
  label,
  title = "Deseja realmente deletar esse registro?",
}: DeleteButtonProps) => {
  return (
    <Dialog>
      <DialogTrigger className="py-2" asChild>
        <Button
          variant="destructive"
          disabled={disabled}
          aria-label={label ?? "Deletar"}
          className="gap-2"
        >
          <TrashIcon />
          {label}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            Essa ação não pode ser desfeita.
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-end gap-2">
          <DialogClose asChild>
            <Button variant="secondary">Cancelar</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="destructive" onClick={() => onConfirm()}>
              Deletar
            </Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  )
}
