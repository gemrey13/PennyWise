"use client";

import { useState, useTransition } from "react";
import { Pencil, Trash2, Plus, Check, X } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  createCategory,
  updateCategory,
  deleteCategory,
} from "@/app/(protected)/actions/settings";
import type { Category, TransactionType } from "@/lib/supabase/types";

interface CategoryManagerProps {
  categories: Category[];
  userId: string;
}

export function CategoryManager({ categories, userId }: CategoryManagerProps) {
  const [newName, setNewName] = useState("");
  const [newType, setNewType] = useState<TransactionType>("expense");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleCreate() {
    if (!newName.trim()) return;

    startTransition(async () => {
      const result = await createCategory({
        name: newName.trim(),
        type: newType,
      });
      if (result.success) {
        toast.success("Category created!");
        setNewName("");
      } else {
        toast.error(result.error ?? "Failed to create category.");
      }
    });
  }

  function handleStartEdit(category: Category) {
    setEditingId(category.id);
    setEditName(category.name);
  }

  function handleCancelEdit() {
    setEditingId(null);
    setEditName("");
  }

  function handleSaveEdit(id: number) {
    if (!editName.trim()) return;

    startTransition(async () => {
      const result = await updateCategory({ id, name: editName.trim() });
      if (result.success) {
        toast.success("Category renamed!");
        setEditingId(null);
        setEditName("");
      } else {
        toast.error(result.error ?? "Failed to update category.");
      }
    });
  }

  function handleDelete(id: number) {
    startTransition(async () => {
      const result = await deleteCategory(id);
      if (result.success) {
        toast.success("Category deleted.");
      } else {
        toast.error(result.error ?? "Failed to delete category.");
      }
    });
  }

  const incomeCategories = categories.filter((c) => c.type === "income");
  const expenseCategories = categories.filter((c) => c.type === "expense");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Categories</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Add new category form */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
          <div className="flex-1">
            <Input
              placeholder="New category name..."
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              maxLength={50}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleCreate();
              }}
            />
          </div>
          <Select
            value={newType}
            onValueChange={(val) => setNewType(val as TransactionType)}
          >
            <SelectTrigger className="w-[130px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="expense">Expense</SelectItem>
              <SelectItem value="income">Income</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={handleCreate} disabled={isPending || !newName.trim()}>
            <Plus className="size-4" />
            Add
          </Button>
        </div>

        {/* Income categories */}
        <CategoryTable
          title="Income Categories"
          categories={incomeCategories}
          userId={userId}
          editingId={editingId}
          editName={editName}
          setEditName={setEditName}
          onStartEdit={handleStartEdit}
          onCancelEdit={handleCancelEdit}
          onSaveEdit={handleSaveEdit}
          onDelete={handleDelete}
          isPending={isPending}
        />

        {/* Expense categories */}
        <CategoryTable
          title="Expense Categories"
          categories={expenseCategories}
          userId={userId}
          editingId={editingId}
          editName={editName}
          setEditName={setEditName}
          onStartEdit={handleStartEdit}
          onCancelEdit={handleCancelEdit}
          onSaveEdit={handleSaveEdit}
          onDelete={handleDelete}
          isPending={isPending}
        />
      </CardContent>
    </Card>
  );
}

// =============================================================================
// Sub-component: Category table for a specific type
// =============================================================================

interface CategoryTableProps {
  title: string;
  categories: Category[];
  userId: string;
  editingId: number | null;
  editName: string;
  setEditName: (name: string) => void;
  onStartEdit: (category: Category) => void;
  onCancelEdit: () => void;
  onSaveEdit: (id: number) => void;
  onDelete: (id: number) => void;
  isPending: boolean;
}

function CategoryTable({
  title,
  categories,
  userId,
  editingId,
  editName,
  setEditName,
  onStartEdit,
  onCancelEdit,
  onSaveEdit,
  onDelete,
  isPending,
}: CategoryTableProps) {
  if (categories.length === 0) return null;

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium">{title}</h3>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead className="w-24">Source</TableHead>
              <TableHead className="w-24 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.map((category) => {
              const isOwn = category.user_id === userId;
              const isEditing = editingId === category.id;

              return (
                <TableRow key={category.id}>
                  <TableCell>
                    {isEditing ? (
                      <Input
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="h-8 max-w-[200px]"
                        maxLength={50}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") onSaveEdit(category.id);
                          if (e.key === "Escape") onCancelEdit();
                        }}
                        autoFocus
                      />
                    ) : (
                      category.name
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-xs">
                      {isOwn ? "Custom" : "System"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {isOwn && (
                      <div className="flex justify-end gap-1">
                        {isEditing ? (
                          <>
                            <Button
                              variant="ghost"
                              size="icon-xs"
                              onClick={() => onSaveEdit(category.id)}
                              disabled={isPending}
                            >
                              <Check className="size-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon-xs"
                              onClick={onCancelEdit}
                            >
                              <X className="size-3" />
                            </Button>
                          </>
                        ) : (
                          <>
                            <Button
                              variant="ghost"
                              size="icon-xs"
                              onClick={() => onStartEdit(category)}
                              disabled={isPending}
                            >
                              <Pencil className="size-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon-xs"
                              onClick={() => onDelete(category.id)}
                              disabled={isPending}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="size-3" />
                            </Button>
                          </>
                        )}
                      </div>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
