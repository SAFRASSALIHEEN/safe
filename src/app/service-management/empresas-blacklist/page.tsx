"use client";

import { useEffect, useRef, useState } from "react";
import { ThemeProvider } from "@/context/ThemeContext";
import ThemeToggle from "@/components/common/ThemeTabSwitcher";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store";
import Image from "next/image";
import { AuthService } from "@/services/authService";
import { BlacklistService } from "@/services/blacklistSerivces/blacklistService";
import { CustomDialog } from "@/components/alerts/CustomDialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  blacklistModel,
  BlackNumber,
} from "@/models/blacklist_models/blacklistModel";
import fraud from "@/assets/icons/fraud.svg";
import spam from "@/assets/icons/spam.svg";
import payment from "@/assets/icons/payment.svg";

import {
  Edit,
  Trash,
  ChevronDown,
  ChevronLast,
  ChevronRight,
  ChevronFirst,
  ChevronLeft,
  ArrowUpDown,
  Plus,
  UploadCloud,
  Download,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import DeleteAlertDialog from "@/components/alerts/CustomAlertDialog";
import { Product, User } from "@/models/auth_models/userModel";
import {
  twoFactorSuccess,
  selectUser,
  setCurrentProduct,
  twoFactorlogout,
  selectCurrentProduct,
} from "@/store/slices/auth/twoFactor.Slice";
import { SelectedProduct } from "@/models/auth_models/selectedProductModel";
import { EmpresasBlackNumber } from "@/models/blacklist_models/empresasBlacklistModel";

import { EmpresasBlacklistService } from "@/services/blacklistSerivces/empresasBlacklistService";
import toast from "react-hot-toast";
import { ApiEndpoints } from "@/constants/apiEndpoints";

export default function Home() {
  const [phoneNumber, setpPhoneNumber] = useState("");
  const [description, setDescription] = useState("");
  const [updatePhoneNumber, setpUpdatePhoneNumber] = useState("");
  const [updateDescription, setUpdateDescription] = useState("");
  const [errors, setErrors] = useState<{
    phoneNumber?: string;
    description?: string;
  }>({});
  const [selection, setSelection] = useState("Fraud");
  const options = ["Spam", "Extortion", "Fraud"];
  const [search, setSearch] = useState<string>("");
  const [sort, setSort] = useState<string>("");
  const [pages, setPages] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const dispatch = useDispatch<AppDispatch>();
  const blacklistState = useSelector(
    (state: RootState) => state.empresasblacklist
  );
  const blacklistItems: EmpresasBlackNumber[] = blacklistState.items;
  const router = useRouter();
  const numberOptions = [5, 10, 15, 20];
  const baseClasses =
    "px-3 py-1 flex flex-row items-center justify-center rounded-md text-sm font-medium border";
  const [open, setOpen] = useState(false);
  const [openCreateBlacklist, setOpenCreateBlacklist] = useState(false);
  const [selectedItem, setSelectedItem] = useState<BlackNumber | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadReport, setUploadReport] = useState<{
    total: number;
    inserted: number;
    errors: { line: number; error: string }[];
  } | null>(null);

  const handleSelect = (value: number) => {
    setPageSize(value);
  };
  const handlePages = (value: any): void => {
    setPages(value);
  };
  const handleSort = (value: string): void => {
    setSort(value);
  };

  const handleSearch = (event: any) => {
    setSearch(event.target.value);
  };

  const currentTenantId: any = useSelector(selectCurrentProduct)?.tenant_id;

  useEffect(() => {
    (async () => {
      await EmpresasBlacklistService.getEmpresasBlacklist(
        dispatch,
        currentTenantId,
        search,
        sort,
        pages,
        pageSize
      );
    })();
  }, [dispatch, search, sort, pages, pageSize]);

  const currentProduct = useSelector(selectCurrentProduct);

  console.log(currentProduct?.tenant_name);

  const handleLogout = async () => {
    // removeAuthToken();
    // router.push('/login'); // Redirect to login after logout

    await AuthService.logout(dispatch, router);
  };

  const validateForm = () => {
    const newErrors: { phoneNumber?: string; description?: string } = {};

    if (!phoneNumber) newErrors.phoneNumber = "Phone number is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateUpdateForm = () => {
    const newErrors: { phoneNumber?: string } = {};

    if (!updatePhoneNumber) newErrors.phoneNumber = "Phone number is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const createBlackList = async () => {
    if (validateForm()) {
      const body = {
        tenant_id: currentTenantId,
        phone_number: phoneNumber,
        category: selection,
        description: description,
      };

      console.log(body);

      await EmpresasBlacklistService.createEmpresasBlacklist(
        body,
        currentTenantId,
        search,
        sort,
        pages,
        pageSize,
        dispatch
      ).then((value) => {
        if (value?.success == true) {
          setOpenCreateBlacklist(false);
        }
      });
    }
  };

  const deleteBlackList = async (
    phoneNumber: string,
    blackNumberID: number
  ) => {
    const payload = {
      tenant_id: currentTenantId,
      phone_number: phoneNumber,
    };

    await EmpresasBlacklistService.deleteEmpresasBlacklist(
      payload,
      blackNumberID,
      dispatch,
      currentTenantId,
      search,
      sort,
      pages,
      pageSize
    );
  };

  const handleConfirm = () => {
    alert("Action confirmed!"); // Perform your desired action here
  };

  function getItemCategoryClasses(category: string) {
    switch (
      category.toLowerCase() // Ensure case-insensitivity
    ) {
      case "spam":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "fraud":
        return "bg-red-50 text-red-700 border-red-200";
      case "extortion":
        return "bg-cyan-50 text-cyan-700 border-cyan-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  }

  const handleItemClick = (item: BlackNumber) => {
    setSelectedItem(item);
    setpUpdatePhoneNumber(item.phone_number);
    setOpen(true);
  };

  const handleCloseDialog = () => {
    setOpen(false);
    setSelectedItem(null);
  };
  const handleCloseCreateBlacklist = () => {
    setOpenCreateBlacklist(false);
  };

  const handleOpenCreateBlacklist = () => {
    setOpenCreateBlacklist(true);
  };

  const handleComplexConfirm = () => {
    alert(`Name: ${name}, Email: ${phoneNumber}, Selected: ${selection}`);
  };

  // Bulk upload handler (updated for FormData/file upload)
  async function handleBulkUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    setUploading(true);

    if (!file) {
      toast.error("No file selected.");
      setUploading(false);
      return;
    }
    if (!file.name.endsWith(".csv")) {
      toast.error("Only .csv files are allowed.");
      event.target.value = "";
      setUploading(false);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size exceeds 5MB limit.");
      event.target.value = "";
      setUploading(false);
      return;
    }

    try {
      const response =
        await EmpresasBlacklistService.bulkUploadEmpresasBlacklist(
          file,
          currentTenantId,
          search,
          sort,
          pages,
          pageSize,
          dispatch
        );

      // Always show summary report if backend returns data, even if errors exist
      if (response && "data" in response && response.data) {
        const { total, inserted, errors } = response.data;
        setUploadReport({ total, inserted, errors: errors || [] });
        let message = `Bulk upload finished: ${inserted} of ${total} records inserted successfully.`;
        if (errors && errors.length > 0) {
          message += ` ${errors.length} failed.`;
        }
        toast.success(message, { duration: 7000 });
      } else if (response && "error" in response && response.error) {
        setUploadReport(null);
        toast.error(response.error);
      }
    } catch (error: any) {
      setUploadReport(null);
      toast.error(error.message || "Failed to upload file");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  // Download CSV template using service/repository
  async function downloadTemplate() {
    try {
      const result =
        await EmpresasBlacklistService.downloadEmpresasBlacklistCsvTemplate();
      if (!result.success) {
        toast.error("Failed to download template");
      }
      // The actual download is handled in the service, so no need to process blob here
    } catch (err) {
      toast.error("Failed to download template");
    }
  }

  return (
    <div className="p-4 dark:bg-[#1E293B] bg-gray-50 text-black dark:text-white ">
      <div className="flex items-center justify-center mt-1 flex-col h-full">
        <div className="w-full md:w-[90%] lg:w-[70%] xl:w-[98%] 2xl:w-[98%]">
          {/* Bulk Upload Report */}
          {uploadReport && (
            <div className="mb-6 p-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow">
              <div className="mb-2 font-bold text-lg text-gray-800 dark:text-gray-100">
                Bulk Upload Report
              </div>
              <div className="flex flex-wrap gap-6 mb-2">
                <div className="text-sm text-gray-700 dark:text-gray-200">
                  <span className="font-semibold">Total:</span>{" "}
                  {uploadReport.total}
                </div>
                <div className="text-sm text-green-700 dark:text-green-400">
                  <span className="font-semibold">Inserted:</span>{" "}
                  {uploadReport.inserted}
                </div>
                <div className="text-sm text-red-700 dark:text-red-400">
                  <span className="font-semibold">Failed:</span>{" "}
                  {uploadReport.errors.length}
                </div>
              </div>
              {uploadReport.errors.length > 0 && (
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm border border-gray-200 dark:border-gray-700 rounded">
                    <thead>
                      <tr className="bg-gray-100 dark:bg-gray-800">
                        <th className="px-4 py-2 text-left font-semibold text-gray-700 dark:text-gray-200 border-b border-gray-200 dark:border-gray-700">
                          Line
                        </th>
                        <th className="px-4 py-2 text-left font-semibold text-gray-700 dark:text-gray-200 border-b border-gray-200 dark:border-gray-700">
                          Error
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {uploadReport.errors.map((err, idx) => (
                        <tr
                          key={idx}
                          className="border-b border-gray-100 dark:border-gray-800"
                        >
                          <td className="px-4 py-2 text-gray-800 dark:text-gray-100">
                            {err.line}
                          </td>
                          <td className="px-4 py-2 text-red-700 dark:text-red-400">
                            {err.error}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
          {/* Search and Add Button */}
          <div className="flex text-2xl font-semibold ml-30 md:ml-0 text-center md:text-left">
            Blacklist
          </div>
          <div className="flex flex-col md:flex-row justify-between mt-5 items-center gap-4 mb-6">
            <Input
              type="text"
              value={search}
              onChange={handleSearch}
              placeholder="Search phone numbers..."
              className="w-full md:w-80 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#3128B7] focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
            {/* Bulk upload and download csv files */}
            <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
              <label
                htmlFor="bulk-upload"
                className="w-full sm:w-auto bg-primary-foreground rounded-md text-center cursor-pointer flex"
              >
                <Button
                  asChild
                  className="border-2 border-[#28b868] dark:border-white bg-white dark:bg-gray-900 hover:bg-[#28b868] text-[#000000] dark:text-white hover:text-white font-semibold py-1 px-4
                              rounded-md shadow-md transition duration-300 ease-in-out w-full md:w-auto"
                  disabled={uploading}
                >
                  <span className="w-full flex items-center justify-center">
                    <UploadCloud className="mr-2 h-4 w-4" />
                    Bulk upload
                  </span>
                </Button>
                <input
                  id="bulk-upload"
                  ref={fileInputRef}
                  type="file"
                  accept=".csv"
                  className="hidden"
                  onChange={handleBulkUpload}
                  disabled={uploading}
                />
              </label>
              <Button
                type="button"
                variant="outline"
                className="border-2 border-[#28b868]  dark:border-white bg-white dark:bg-gray-900 hover:bg-[#28b868] dark:hover:bg-[#28b868] text-[#000000] dark:text-white hover:text-white font-semibold py-1 px-4
                              rounded-md shadow-md transition duration-300 ease-in-out w-full md:w-auto"
                onClick={downloadTemplate}
              >
                <Download className="mr-2 h-4 w-4" />
                Bulk template
              </Button>
              <Button
                className="bg-[#28b868] hover:bg-[#28b898] text-white font-semibold py-2 px-4 rounded-md shadow-md transition duration-300 ease-in-out w-full sm:w-auto"
                onClick={() => handleOpenCreateBlacklist()}
              >
                Add new number
                <Plus className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Blacklist Table */}
          <div className="overflow-x-auto border border-gray-200 rounded-lg shadow-sm dark:border-gray-700">
            <Table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <TableHeader className="bg-gray-50 dark:bg-gray-800 sticky top-0 z-10">
                <TableRow>
                  <TableHead className="px-6 py-3 text-left text-m font-extrabold text-gray-900  tracking-wider dark:text-gray-300 w-[50px]">
                    No
                  </TableHead>
                  <TableHead className="px-6 py-3 text-left text-m font-extrabold text-gray-900  tracking-wider dark:text-gray-300">
                    <button
                      onClick={() => handleSort("phone_number")}
                      className="cursor-pointer flex items-center gap-1"
                    >
                      Phone number
                      <ArrowUpDown className="w-3 h-3 text-gray-400" />
                    </button>
                  </TableHead>
                  <TableHead className="px-6 py-3 text-left text-m font-extrabold text-gray-900 tracking-wider dark:text-gray-300">
                    <button className="cursor-pointer flex items-center gap-1">
                      Description
                    </button>
                  </TableHead>
                  <TableHead className="px-6 py-3 text-center text-m font-extrabold text-gray-900 tracking-wider dark:text-gray-300 w-[120px]">
                    <button
                      onClick={() => handleSort("category")}
                      className="cursor-pointer flex items-center justify-center gap-1 w-full"
                    >
                      Category
                      <ArrowUpDown className="w-3 h-3 text-gray-400" />
                    </button>
                  </TableHead>
                  <TableHead className="px-6 py-3 text-center text-m font-extrabold text-gray-900 tracking-wider dark:text-gray-300 w-[100px] md:w-[120px]">
                    Options
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
                {blacklistState.items.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="px-6 py-4 text-center text-gray-500 dark:text-gray-400"
                    >
                      No blacklist entries found.
                    </TableCell>
                  </TableRow>
                ) : (
                  blacklistState.items.map((item, index) => (
                    <TableRow
                      key={item.black_number_id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-150 ease-in-out"
                    >
                      <TableCell className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-200">
                        {index + 1}
                      </TableCell>
                      <TableCell className="px-6 py-3 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                        {item.phone_number}
                      </TableCell>
                      <TableCell className="px-6 py-3 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                        {item.description}
                      </TableCell>
                      <TableCell className="px-6 py-3 whitespace-nowrap text-center">
                        <div
                          className={`${getItemCategoryClasses(
                            item.category
                          )} ${baseClasses} mx-auto w-fit`}
                        >
                          {item.category.charAt(0).toUpperCase() +
                            item.category.slice(1)}
                          <Image
                            src={
                              item.category.toLowerCase() === "spam"
                                ? spam
                                : item.category.toLowerCase() === "extortion"
                                ? payment
                                : fraud
                            }
                            alt={item.category}
                            width={16}
                            height={16}
                          />
                        </div>
                      </TableCell>
                      {/* --- UPDATED TableCell for Options --- */}
                      <TableCell className="px-6 py-3 whitespace-nowrap text-center text-sm font-medium w-[100px] md:w-[120px]">
                        <div className="flex items-center justify-center gap-2">
                          {" "}
                          {/* Reduced gap slightly for compactness */}
                          <span className="text-gray-300 dark:text-gray-600 font-normal">
                            |
                          </span>{" "}
                          {/* Font-normal for divider */}
                          <DeleteAlertDialog
                            triggerButton={
                              <button
                                className="p-2 rounded-md hover:bg-red-100 dark:hover:bg-red-900 transition-colors duration-150 ease-in-out group" // Added group class for hover
                                aria-label="Delete"
                              >
                                <Trash
                                  className="h-4 w-4 text-red-600 group-hover:text-red-700 dark:text-red-400 dark:group-hover:text-red-300" // Color change on hover
                                />
                              </button>
                            }
                            actionButtonText="Delete"
                            title="Delete blacklist "
                            description={`Are you sure to delete phone number: ${item.phone_number} ?`}
                            onConfirm={() =>
                              deleteBlackList(
                                item.phone_number,
                                item.black_number_id
                              )
                            }
                          />
                          <span className="text-gray-300 dark:text-gray-600 font-normal">
                            |
                          </span>
                        </div>
                      </TableCell>
                      {/* --- END UPDATED TableCell for Options --- */}
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination Controls */}
          <div className="flex flex-col md:flex-row justify-between items-center w-full mt-6 p-4 bg-gray-100 border-1 dark:bg-gray-800 rounded-lg shadow-sm">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Entries per page:
              </p>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-md border border-gray-300 bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-600"
                  >
                    {pageSize !== null ? pageSize : "Select a Number"}
                    <ChevronDown className="ml-2 h-4 w-4 text-gray-500 dark:text-gray-400" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-white border border-gray-200 rounded-md shadow-lg dark:bg-gray-800 dark:border-gray-700">
                  {numberOptions.map((number) => (
                    <DropdownMenuItem
                      key={number}
                      onSelect={() => handleSelect(number)}
                      className="px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
                    >
                      {number}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="text-sm text-gray-700 dark:text-gray-300">
                {blacklistState.items.length === 0
                  ? 0
                  : (pages - 1) * pageSize + 1}
                -{(pages - 1) * pageSize + blacklistState.items.length} of{" "}
                {blacklistState.count}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePages(1)}
                  disabled={pages === 1}
                  className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                  aria-label="First page"
                >
                  <ChevronFirst className="text-gray-700 dark:text-gray-300 h-4 w-4" />
                </button>
                <button
                  onClick={() => handlePages(pages - 1)}
                  disabled={pages === 1}
                  className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="text-gray-700 dark:text-gray-300 h-4 w-4" />
                </button>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {blacklistState.currentPage} of {blacklistState.numPages}
                </span>
                <button
                  onClick={() => handlePages(pages + 1)}
                  disabled={pages === blacklistState.numPages}
                  className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                  aria-label="Next page"
                >
                  <ChevronRight className="text-gray-700 dark:text-gray-300 h-4 w-4" />
                </button>
                <button
                  onClick={() => handlePages(blacklistState.numPages)}
                  disabled={pages === blacklistState.numPages}
                  className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                  aria-label="Last page"
                >
                  <ChevronLast className="text-gray-700 dark:text-gray-300 h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Update Blacklist Dialog */}

      {/* Create Blacklist Dialog */}
      <CustomDialog
        open={openCreateBlacklist}
        onOpenChange={handleCloseCreateBlacklist}
        title="Add new blacklist"
        description="Fill the following to add a new blacklist number"
        footer={
          <>
            <Button
              variant="outline"
              onClick={handleCloseCreateBlacklist}
              className="px-4 py-2 text-sm font-medium rounded-md border border-gray-300 text-gray-700 dark:text-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              Cancel
            </Button>
            <Button
              variant="default"
              className="bg-[#28b868] hover:bg-[#28b868] text-white font-semibold py-2 px-4 rounded-md"
              onClick={() => createBlackList()}
            >
              Add
            </Button>
          </>
        }
      >
        <div className="grid gap-6 p-4">
          <div className="grid grid-cols-1 gap-2 md:grid-cols-[1fr_3fr] md:items-center">
            <Label
              htmlFor="phoneNumber"
              className="text-left md:text-right font-medium text-gray-700 dark:text-gray-300"
            >
              Phone number
            </Label>
            <Input
              id="phoneNumber"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#3128B7] focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              value={phoneNumber}
              onChange={(e) => setpPhoneNumber(e.target.value)}
            />
            {errors.phoneNumber && (
              <span className="text-red-500 text-xs mt-1 col-span-full md:col-start-2">
                {errors.phoneNumber}
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-[1fr_3fr] md:items-center">
            <Label
              htmlFor="description"
              className="text-left md:text-right font-medium text-gray-700 dark:text-gray-300"
            >
              Description
            </Label>
            <Input
              id="description"
              type="text"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#3128B7] focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-[1fr_3fr] md:items-center">
            <Label
              htmlFor="category"
              className="text-left md:text-right font-medium text-gray-700 dark:text-gray-300"
            >
              Category
            </Label>
            <Select value={selection} onValueChange={setSelection}>
              <SelectTrigger className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#3128B7] focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                <SelectValue placeholder={selection} />
              </SelectTrigger>
              <SelectContent className="bg-white border border-gray-200 rounded-md shadow-lg dark:bg-gray-800 dark:border-gray-700">
                {options.map((option) => (
                  <SelectItem
                    key={option}
                    value={option}
                    className="px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
                  >
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CustomDialog>
    </div>
  );
}
